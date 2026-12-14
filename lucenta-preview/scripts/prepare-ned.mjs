import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const generator = fileURLToPath(new URL("../../脚本/生成线框发布文件.py", import.meta.url));
const target = fileURLToPath(new URL("../public/", import.meta.url));
const python = process.env.MIGO_PYTHON || (process.platform === "win32" ? "python" : "python3");
const result = spawnSync(python, ["-X", "utf8", generator, "--assets-only", "--output", target], {
  stdio: "inherit",
});

if (result.error || result.status !== 0) {
  console.error(result.error?.message ?? "NED V03 资源准备失败。可用 MIGO_PYTHON 指定 Python 路径。");
  process.exit(1);
}
