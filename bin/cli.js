#!/usr/bin/env node

// 这个脚本作为启动器，使用 tsx 运行 TypeScript 源码
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import fs from 'fs';

// 获取当前脚本所在目录
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 寻找 tsx 路径
const findTsx = () => {
  // 首先尝试在当前包内找 tsx
  const localTsx = resolve(__dirname, '../node_modules/.bin/tsx');
  
  if (fs.existsSync(localTsx)) {
    return localTsx;
  }

  // 尝试在父级依赖中找 tsx
  const parentTsx = resolve(__dirname, '../../tsx/dist/cli.mjs');
  
  if (fs.existsSync(parentTsx)) {
    return parentTsx;
  }

  // 最后尝试全局 tsx
  return 'tsx';
};

// 目标 TS 文件路径
const sourceFile = resolve(__dirname, '../src/index.ts');

// 使用 spawn 启动 tsx 并传递参数
const child = spawn(findTsx(), ['--max-old-space-size=4096', sourceFile, ...process.argv.slice(2)], {
  stdio: 'inherit',
  shell: true
});

// 处理子进程退出
child.on('exit', (code) => {
  process.exit(code);
});

// 处理子进程错误
child.on('error', (err) => {
  console.error('启动失败，请确保已安装 tsx：npm install -g tsx');
  console.error(err);
  process.exit(1);
}); 