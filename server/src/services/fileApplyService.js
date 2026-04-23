import fs from "fs/promises";
import path from "path";

const normalizeLines = (value = "") =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

const ensureInsideRoot = (projectRoot, candidatePath) => {
  const resolvedRoot = path.resolve(projectRoot);
  const resolvedCandidate = path.resolve(candidatePath);
  const relative = path.relative(resolvedRoot, resolvedCandidate);

  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Refusing to write outside project root: ${candidatePath}`);
  }

  return {
    resolvedRoot,
    resolvedCandidate,
    relativePath: relative || path.basename(resolvedCandidate)
  };
};

export const parseTargetFiles = (targetFilesInput = "") => normalizeLines(targetFilesInput);

export const applyCodeChanges = async ({ projectRoot, codeChanges, selectedIndexes }) => {
  if (!projectRoot) {
    throw new Error("Project root is required to apply fixes.");
  }

  const rootStats = await fs.stat(projectRoot).catch(() => null);

  if (!rootStats?.isDirectory()) {
    throw new Error("Project root does not exist or is not a directory.");
  }

  if (!Array.isArray(selectedIndexes) || selectedIndexes.length === 0) {
    throw new Error("Select at least one code change to apply.");
  }

  const selectedChanges = selectedIndexes.map((index) => ({
    index,
    change: codeChanges[index]
  }));

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupRoot = path.join(projectRoot, ".bugfix-backups", timestamp);
  const appliedFiles = [];

  for (const { index, change } of selectedChanges) {
    if (!change) {
      throw new Error(`Selected change ${index + 1} does not exist.`);
    }

    if (!change.file || !change.updatedCode?.trim()) {
      throw new Error(`Selected change ${index + 1} is missing a concrete file path or full updated code.`);
    }

    const targetPath = path.isAbsolute(change.file) ? change.file : path.join(projectRoot, change.file);
    const { resolvedCandidate, relativePath } = ensureInsideRoot(projectRoot, targetPath);

    const currentContent = await fs.readFile(resolvedCandidate, "utf8").catch(() => null);

    if (currentContent === null) {
      throw new Error(`Target file does not exist: ${relativePath}`);
    }

    const backupPath = path.join(backupRoot, `${relativePath}.bak`);
    await fs.mkdir(path.dirname(backupPath), { recursive: true });
    await fs.writeFile(backupPath, currentContent, "utf8");
    await fs.writeFile(resolvedCandidate, change.updatedCode, "utf8");

    appliedFiles.push({
      file: relativePath,
      backupPath,
      summary: change.summary
    });
  }

  return {
    backupRoot,
    appliedFiles
  };
};
