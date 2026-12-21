'use strict';

if (location.protocol === 'file:') {
    for (const link of document.querySelectorAll('a[href="./"], a[href^="./#"]')) {
        const fragment = link.getAttribute('href').slice(2);
        link.setAttribute('href', './index.html' + fragment);
    }
}

const draft = document.querySelector('#book-draft');
if (draft) {
    const fields = [...draft.querySelectorAll('textarea')];
    const status = document.querySelector('#book-draft-status');
    const key = 'finance-textbook-paper-v1:' + new URL('.', location.href).pathname;

    try {
        const savedDraft = JSON.parse(localStorage.getItem(key) || '{}');
        for (const field of fields) {
            if (typeof savedDraft?.[field.name] === 'string') {
                field.value = savedDraft[field.name].slice(0, field.maxLength);
            }
        }
    } catch {
        status.textContent = '本机草稿暂无法读取，可以导出本页输入。';
    }

    draft.addEventListener('input', () => {
        const current = Object.fromEntries(fields.map(field => [field.name, field.value]));
        try {
            localStorage.setItem(key, JSON.stringify(current));
            status.textContent = '已保存到本机。';
        } catch {
            status.textContent = '本机存储不可用，请导出当前草稿。';
        }
    });

    draft.addEventListener('submit', event => {
        event.preventDefault();
        const sections = fields.map(field => field.labels[0].textContent + '\n' + field.value);
        const file = new Blob(['\ufeff金融数据分析 · 课程论文草稿\n\n', sections.join('\n\n')], {type: 'text/plain;charset=utf-8'});
        const url = URL.createObjectURL(file);
        const link = document.createElement('a');
        link.href = url;
        link.download = '金融数据分析_课程论文草稿.txt';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
    });
}
