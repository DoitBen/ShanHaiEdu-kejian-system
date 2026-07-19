#!/usr/bin/env python3
"""Build the current frontend specification package deterministically."""

from __future__ import annotations

import argparse
import hashlib
import json
import shutil
import subprocess
import sys
import tempfile
from datetime import date
from pathlib import Path, PurePosixPath
from zipfile import BadZipFile, ZIP_STORED, ZipFile, ZipInfo


ROOT = Path(__file__).resolve().parents[1]
PACKAGE_NAME = "shanhaiedu-frontend-package"
ARCHIVE_PATH = ROOT / "deliverables" / f"{PACKAGE_NAME}.zip"
FRONTEND_CHECKSUMS_PATH = ROOT / "docs" / "frontend" / "CHECKSUMS.sha256"
FRONTEND_MANIFEST_PATH = ROOT / "docs" / "frontend" / "manifest.json"

PACKAGE_PATHS = (
    "AGENTS.md",
    "CURRENT_STATUS.md",
    "README.md",
    "contracts",
    "docs/START_HERE.md",
    "docs/backend",
    "docs/frontend",
    "docs/governance/DELIVERY_ROADMAP.md",
    "docs/governance/DOCUMENT_POLICY.md",
    "docs/governance/TEAM_WORKFLOW.md",
    "docs/product/PRODUCT_SPEC.md",
    "docs/product/REQUIREMENTS_ANALYSIS.md",
    "docs/vendor/FRONTEND_KICKOFF_INSTRUCTION.md",
    "docs/workflows/END_TO_END_WORKFLOW.md",
    "docs/workflows/INTRO_ANCHORS.md",
    "docs/workflows/PPT_PRODUCTION.md",
    "docs/workflows/VIDEO_PRODUCTION.md",
)

TEXT_SUFFIXES = {
    ".css",
    ".env",
    ".html",
    ".ini",
    ".json",
    ".md",
    ".svg",
    ".toml",
    ".txt",
    ".xml",
    ".yaml",
    ".yml",
}
TEXT_FILENAMES = {".env.example"}


def tracked_files(*pathspecs: str) -> list[Path]:
    result = subprocess.run(
        ["git", "ls-files", "--cached", "-z", "--", *pathspecs],
        cwd=ROOT,
        check=True,
        capture_output=True,
    )
    relative_paths = [
        Path(part.decode("utf-8"))
        for part in result.stdout.split(b"\0")
        if part
    ]
    return sorted(relative_paths, key=lambda path: path.as_posix())


def sha256_bytes(content: bytes) -> str:
    digest = hashlib.sha256()
    digest.update(content)
    return digest.hexdigest()


def canonical_file_bytes(path: Path, relative: Path) -> bytes:
    content = path.read_bytes()
    if relative.suffix.lower() in TEXT_SUFFIXES or relative.name in TEXT_FILENAMES:
        if b"\0" in content:
            raise ValueError(f"文本文件包含 NUL 字节：{relative.as_posix()}")
        return content.replace(b"\r\n", b"\n").replace(b"\r", b"\n")
    return content


def checksum_text(base: Path, files: list[Path], *, canonicalize: bool = False) -> str:
    lines: list[str] = []
    for relative in sorted(files, key=lambda path: path.as_posix()):
        path = base / relative
        content = (
            canonical_file_bytes(path, relative) if canonicalize else path.read_bytes()
        )
        lines.append(f"{sha256_bytes(content)}  ./{relative.as_posix()}")
    return "\n".join(lines) + "\n"


def frontend_checksum_text() -> str:
    files = tracked_files("docs/frontend")
    relative_files = [
        path.relative_to("docs/frontend")
        for path in files
        if path != Path("docs/frontend/CHECKSUMS.sha256")
    ]
    return checksum_text(
        ROOT / "docs" / "frontend", relative_files, canonicalize=True
    )


def package_date() -> date:
    manifest = json.loads(FRONTEND_MANIFEST_PATH.read_text(encoding="utf-8"))
    try:
        return date.fromisoformat(manifest["updated_at"])
    except (KeyError, TypeError, ValueError) as exc:
        raise ValueError(
            "docs/frontend/manifest.json 的 updated_at 必须是 YYYY-MM-DD"
        ) from exc


def package_manifest(generated_on: date) -> str:
    payload = {
        "package": PACKAGE_NAME,
        "generated_at": generated_on.isoformat(),
        "entry": "PACKAGE_README.md",
        "scope": "当前前端产品、工作流、工程规范与共享合同",
        "source_of_truth": "Git仓库现行文件",
        "contains_source_code": False,
        "source_code_location": "apps/web（通过Git分支和Pull Request交付）",
    }
    return json.dumps(payload, ensure_ascii=False, indent=2) + "\n"


def package_readme(generated_on: date) -> str:
    return f"""# 山海教育前端规格交付包

生成日期：{generated_on.isoformat()}

本包用于前端实施、评审和接口联调准备，包含当前产品、工作流、前端工程规范与共享合同。仓库现行文件是唯一事实源。

本包不包含 `apps/web` 源码，也不能替代 Git 分支和 Pull Request。源码交付、构建和运行以仓库为准。

建议按以下顺序阅读：

1. `docs/frontend/README.md`
2. `docs/START_HERE.md`
3. 与页面相关的 `docs/workflows/`
4. `contracts/`

根目录 `CHECKSUMS.sha256` 覆盖包内全部交付文件；`docs/frontend/CHECKSUMS.sha256` 覆盖前端规格目录。
"""


def stage_package(stage_root: Path, expected_frontend_checksums: str) -> Path:
    package_root = stage_root / PACKAGE_NAME
    package_root.mkdir(parents=True)

    files = tracked_files(*PACKAGE_PATHS)
    if not files:
        raise RuntimeError("没有找到前端交付包源文件")

    for relative in files:
        source = ROOT / relative
        if not source.is_file():
            raise FileNotFoundError(f"交付包源文件不存在：{relative.as_posix()}")
        if source.is_symlink():
            raise ValueError(f"交付包不允许符号链接：{relative.as_posix()}")
        try:
            source.resolve().relative_to(ROOT.resolve())
        except ValueError as exc:
            raise ValueError(
                f"交付包源文件越出仓库：{relative.as_posix()}"
            ) from exc
        destination = package_root / relative
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(canonical_file_bytes(source, relative))

    packaged_frontend_checksums = (
        package_root / "docs" / "frontend" / "CHECKSUMS.sha256"
    )
    packaged_frontend_checksums.write_text(
        expected_frontend_checksums, encoding="utf-8", newline="\n"
    )

    generated_on = package_date()
    (package_root / "PACKAGE_MANIFEST.json").write_text(
        package_manifest(generated_on), encoding="utf-8", newline="\n"
    )
    (package_root / "PACKAGE_README.md").write_text(
        package_readme(generated_on), encoding="utf-8", newline="\n"
    )

    checksum_files = [
        path.relative_to(package_root)
        for path in package_root.rglob("*")
        if path.is_file() and path != package_root / "CHECKSUMS.sha256"
    ]
    checksum_files = sorted(checksum_files, key=lambda path: path.as_posix())
    (package_root / "CHECKSUMS.sha256").write_text(
        checksum_text(package_root, checksum_files), encoding="utf-8", newline="\n"
    )
    return package_root


def zip_info(archive_name: str, generated_on: date) -> ZipInfo:
    info = ZipInfo(
        archive_name,
        date_time=(generated_on.year, generated_on.month, generated_on.day, 0, 0, 0),
    )
    info.compress_type = ZIP_STORED
    info.create_system = 3
    info.external_attr = 0o100644 << 16
    return info


def build_archive(output: Path, package_root: Path) -> None:
    generated_on = package_date()
    output.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(output, "w", compression=ZIP_STORED) as archive:
        for source in sorted(
            (path for path in package_root.rglob("*") if path.is_file()),
            key=lambda path: path.relative_to(package_root.parent).as_posix(),
        ):
            relative = PurePosixPath(source.relative_to(package_root.parent).as_posix())
            archive.writestr(zip_info(str(relative), generated_on), source.read_bytes())


def parse_checksums(content: str) -> list[tuple[str, PurePosixPath]]:
    entries: list[tuple[str, PurePosixPath]] = []
    for line in content.splitlines():
        digest, separator, raw_path = line.partition("  ./")
        if not separator or len(digest) != 64 or any(
            character not in "0123456789abcdef" for character in digest
        ):
            raise ValueError(f"无效校验和记录：{line}")
        relative = PurePosixPath(raw_path)
        if relative.is_absolute() or ".." in relative.parts:
            raise ValueError(f"校验和路径越界：{raw_path}")
        entries.append((digest, relative))
    return entries


def verify_checksum_file(
    archive: ZipFile, checksum_member: str, member_root: PurePosixPath
) -> None:
    content = archive.read(checksum_member).decode("utf-8")
    for expected, relative in parse_checksums(content):
        member = str(member_root / relative)
        actual = sha256_bytes(archive.read(member))
        if actual != expected:
            raise ValueError(f"包内校验和不匹配：{member}")


def verify_archive(path: Path) -> None:
    try:
        with ZipFile(path) as archive:
            names = archive.namelist()
            if len(names) != len(set(names)):
                raise ValueError("交付包包含重复条目")
            for name in names:
                member = PurePosixPath(name)
                if member.is_absolute() or ".." in member.parts:
                    raise ValueError(f"交付包路径越界：{name}")
                if not member.parts or member.parts[0] != PACKAGE_NAME:
                    raise ValueError(f"交付包条目不在统一根目录：{name}")
            corrupt_member = archive.testzip()
            if corrupt_member:
                raise ValueError(f"交付包 CRC 校验失败：{corrupt_member}")
            root = PurePosixPath(PACKAGE_NAME)
            verify_checksum_file(
                archive, str(root / "CHECKSUMS.sha256"), root
            )
            verify_checksum_file(
                archive,
                str(root / "docs/frontend/CHECKSUMS.sha256"),
                root / "docs/frontend",
            )
    except BadZipFile as exc:
        raise ValueError(f"交付包不是有效 ZIP：{path}") from exc


def compare_file(path: Path, expected: bytes, label: str) -> bool:
    if not path.is_file():
        print(f"error: 缺少{label}：{path.relative_to(ROOT)}", file=sys.stderr)
        return False
    if path.read_bytes() != expected:
        print(f"error: {label}已过期，请运行 scripts/build_frontend_package.py", file=sys.stderr)
        return False
    return True


def run(check_only: bool) -> int:
    expected_frontend_checksums = frontend_checksum_text()
    with tempfile.TemporaryDirectory(prefix="shanhaiedu-frontend-package-") as temporary:
        temporary_root = Path(temporary)
        package_root = stage_package(temporary_root, expected_frontend_checksums)
        generated_archive = temporary_root / ARCHIVE_PATH.name
        build_archive(generated_archive, package_root)

        if check_only:
            valid = compare_file(
                FRONTEND_CHECKSUMS_PATH,
                expected_frontend_checksums.encode("utf-8"),
                "前端规范校验和",
            )
            valid = compare_file(
                ARCHIVE_PATH,
                generated_archive.read_bytes(),
                "前端交付包",
            ) and valid
            if valid:
                try:
                    verify_archive(ARCHIVE_PATH)
                except (KeyError, UnicodeError, ValueError) as exc:
                    print(f"error: {exc}", file=sys.stderr)
                    valid = False
            if valid:
                print("前端规范校验和与交付包均为当前版本")
                return 0
            return 1

        FRONTEND_CHECKSUMS_PATH.write_text(
            expected_frontend_checksums, encoding="utf-8", newline="\n"
        )
        ARCHIVE_PATH.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(generated_archive, ARCHIVE_PATH)

    print(f"已更新 {FRONTEND_CHECKSUMS_PATH.relative_to(ROOT)}")
    print(f"已更新 {ARCHIVE_PATH.relative_to(ROOT)}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--check",
        action="store_true",
        help="仅检查校验和与交付包是否可由当前源文件重建",
    )
    args = parser.parse_args()
    return run(check_only=args.check)


if __name__ == "__main__":
    raise SystemExit(main())
