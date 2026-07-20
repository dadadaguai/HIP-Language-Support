// 简单测试脚本：验证补全项逻辑
const assert = require('assert');

// Mock vscode module
const mockVscode = {
    CompletionItemKind: {
        Keyword: 14,
        Function: 1,
        Struct: 22,
        Constant: 20,
        Snippet: 15,
    },
    CompletionItem: class {
        constructor(label, kind) {
            this.label = label;
            this.kind = kind;
        }
    },
    SnippetString: class {
        constructor(value) { this.value = value; }
    },
    languages: {
        registerCompletionItemProvider: (selector, provider) => {
            capturedProvider = provider;
            return { dispose: () => {} };
        }
    }
};

let capturedProvider = null;

// Inject mock - vscode module doesn't exist in Node, need to inject directly
const Module = require('module');
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function(request, ...args) {
    if (request === 'vscode') return 'vscode';
    return originalResolve.call(this, request, ...args);
};
require.cache['vscode'] = {
    id: 'vscode',
    filename: 'vscode',
    loaded: true,
    exports: mockVscode
};

// Load extension
const ext = require('../out/extension.js');

// Test activate
const mockContext = { subscriptions: [] };
ext.activate(mockContext);

console.log('✓ activate() 成功注册');
console.log(`  注册了 ${mockContext.subscriptions.length} 个 provider`);

// Get the provider
const provider = capturedProvider;
assert(provider, 'provider 应该被注册');

// Create mock document
function createMockDoc(text, line = 0, char = 0) {
    return {
        getWordRangeAtPosition: (pos) => {
            const lineText = text.split('\n')[pos.line] || '';
            // Find word at position
            const wordRegex = /\w+/g;
            let match;
            while ((match = wordRegex.exec(lineText)) !== null) {
                if (match.index <= pos.character && match.index + match[0].length >= pos.character) {
                    return {
                        start: { line: pos.line, character: match.index, isEqual: (o) => o.line === pos.line && o.character === match.index },
                        end: { line: pos.line, character: match.index + match[0].length }
                    };
                }
            }
            return null;
        },
        getText: (range) => {
            const lineText = text.split('\n')[range.start.line] || '';
            return lineText.substring(range.start.character, range.end.character);
        }
    };
}

const mockPos = (line, char) => ({ line, character: char });
const mockToken = { isCancellationRequested: false };
const mockCtx = {};

// Test 1: 空行触发 - 应返回所有项
console.log('\n--- 测试1: 空行触发补全 ---');
const doc1 = createMockDoc('    ', 0, 4);
const result1 = provider.provideCompletionItems(doc1, mockPos(0, 4), mockToken, mockCtx);
console.log(`  返回 ${result1.length} 个补全项`);
assert(result1.length > 100, '应该返回100+个补全项');

// Test 2: 检查是否包含 C++ 标准类型
console.log('\n--- 测试2: C++ 标准类型检查 ---');
const labels1 = result1.map(item => typeof item.label === 'string' ? item.label : item.label.label);
const cppTypes = ['int', 'float', 'double', 'char', 'bool', 'size_t', 'unsigned int'];
for (const t of cppTypes) {
    assert(labels1.includes(t), `应该包含 C++ 类型: ${t}`);
    console.log(`  ✓ 包含 ${t}`);
}

// Test 3: 检查是否包含 C++ 关键字
console.log('\n--- 测试3: C++ 关键字检查 ---');
const cppKw = ['if', 'else', 'for', 'while', 'return', 'class', 'struct', 'namespace', 'template', 'const', 'static'];
for (const k of cppKw) {
    assert(labels1.includes(k), `应该包含 C++ 关键字: ${k}`);
    console.log(`  ✓ 包含 ${k}`);
}

// Test 4: 检查是否包含 C++ 标准库
console.log('\n--- 测试4: C++ 标准库检查 ---');
const cppLib = ['std::cin', 'std::cout', 'std::endl', 'std::string', 'std::vector', 'std::sort'];
for (const lib of cppLib) {
    assert(labels1.includes(lib), `应该包含 C++ 标准库: ${lib}`);
    console.log(`  ✓ 包含 ${lib}`);
}

// Test 5: 检查不包含向量类型
console.log('\n--- 测试5: 向量类型移除检查 ---');
const vectorTypes = ['int1', 'int2', 'int3', 'int4', 'float1', 'float2', 'double1', 'char1', 'make_int1', 'make_float2'];
for (const vt of vectorTypes) {
    assert(!labels1.includes(vt), `不应该包含向量类型: ${vt}`);
    console.log(`  ✓ 已移除 ${vt}`);
}

// Test 6: 检查 HIP 专有项仍然存在
console.log('\n--- 测试6: HIP 专有项检查 ---');
const hipItems = ['hipMalloc', 'hipFree', 'hipMemcpy', '__global__', '__device__', 'threadIdx', 'blockIdx'];
for (const hip of hipItems) {
    assert(labels1.includes(hip), `应该包含 HIP 项: ${hip}`);
    console.log(`  ✓ 包含 ${hip}`);
}

// Test 7: 检查 sortText 排序优先级
console.log('\n--- 测试7: 排序优先级检查 ---');
const intItem = result1.find(i => (typeof i.label === 'string' ? i.label : i.label.label) === 'int');
const hipMallocItem = result1.find(i => (typeof i.label === 'string' ? i.label : i.label.label) === 'hipMalloc');
assert(intItem.sortText, 'int 应该有 sortText');
assert(hipMallocItem.sortText, 'hipMalloc 应该有 sortText');
assert(intItem.sortText < hipMallocItem.sortText, 'int 应该排在 hipMalloc 前面');
console.log(`  int.sortText = "${intItem.sortText}"`);
console.log(`  hipMalloc.sortText = "${hipMallocItem.sortText}"`);
console.log(`  ✓ C++ 类型优先级高于 HIP API`);

// Test 8: 前缀过滤
console.log('\n--- 测试8: 前缀过滤检查 ---');
const doc2 = createMockDoc('hipM', 0, 4);
const result2 = provider.provideCompletionItems(doc2, mockPos(0, 4), mockToken, mockCtx);
const labels2 = result2.map(item => typeof item.label === 'string' ? item.label : item.label.label);
console.log(`  输入 "hipM" 返回 ${result2.length} 个结果:`);
labels2.forEach(l => console.log(`    - ${l}`));
assert(labels2.includes('hipMalloc'), '应该包含 hipMalloc');
assert(!labels2.includes('int'), '不应该包含 int');

// Test 9: 代码片段检查
console.log('\n--- 测试9: 代码片段检查 ---');
const snippets = ['main', 'for', 'forr', 'cout', 'cin', '#include'];
for (const s of snippets) {
    assert(labels1.includes(s), `应该包含代码片段: ${s}`);
    console.log(`  ✓ 包含片段 "${s}"`);
}

console.log('\n✅ 所有测试通过！');
