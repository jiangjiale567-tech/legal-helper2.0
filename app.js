// 核心案例数据 (替换为创业方向)
const casesData = [
    {
        id: 1,
        category: '股权分配',
        title: '平分股权陷阱：50:50结构导致公司僵局',
        summary: '两位创始人平分股权，在公司方向产生分歧时无法做出有效决策，最终导致错失融资并清算。',
    },
    {
        id: 2,
        category: '知识产权',
        title: '未签竞业协议，CTO离职带走核心源码',
        summary: '初创公司未与核心技术人员签署保密与竞业限制协议，导致相似竞品在半年后迅速上线。'
    },
    {
        id: 3,
        category: '劳动用工',
        title: '以"期权"替代工资，违反劳动法被双倍索赔',
        summary: '公司为节省现金流，与员工口头约定以期权抵扣部分基本工资，后被员工仲裁要求补齐工资及赔偿。'
    },
    {
        id: 4,
        category: '股权分配',
        title: '缺乏成熟期（Vesting）条款，离职联创带走巨额股份',
        summary: '早期联合创始人工作三个月后离职，因没有签署股权分期成熟协议，直接拿走20%公司股份，导致后续无法融资。'
    }
];

// 导航切换逻辑
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelectorAll('.nav-menu a').forEach(l => l.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        
        this.classList.add('active');
        const targetId = this.getAttribute('href').substring(1);
        document.getElementById(targetId).classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// 渲染案例
function renderCases(cases = casesData) {
    const casesList = document.getElementById('casesList');
    casesList.innerHTML = cases.map(caseItem => `
        <div class="case-card">
            <span class="case-category">${caseItem.category}</span>
            <h3>${caseItem.title}</h3>
            <p>${caseItem.summary}</p>
        </div>
    `).join('');
}

// 筛选案例
function filterCases(category) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if (category === 'all') {
        renderCases(casesData);
    } else {
        renderCases(casesData.filter(c => c.category === category));
    }
}

// 职业规划与机会成本计算器逻辑
function calculateCareer() {
    const salary = parseFloat(document.getElementById('currentSalary').value) || 0;
    const years = parseFloat(document.getElementById('startupYears').value) || 0;
    const invest = parseFloat(document.getElementById('investAmount').value) || 0;
    const equity = parseFloat(document.getElementById('equityShare').value) || 0;
    const valuation = parseFloat(document.getElementById('expectedValuation').value) || 0;

    if (!salary || !years || !valuation) {
        alert('请至少填写薪资、年限与预期估值以进行分析。');
        return;
    }

    // 计算机会成本： 放弃的工资 + 投入的本金
    const opportunityCost = (salary * years) + invest;
    
    // 计算期权价值： 估值 * (股份比例/100)
    const equityValue = valuation * (equity / 100);
    
    // 盈亏状况
    const netProfit = equityValue - opportunityCost;
    const isProfitable = netProfit > 0;
    const color = isProfitable ? '#10B981' : '#EF4444'; // 绿 or 红

    const html = `
        <h4 style="margin-bottom:16px; color:#0F172A; font-size: 18px;">📊 决策财务模型分析</h4>
        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #E2E8F0; padding-bottom: 12px; margin-bottom: 12px;">
            <span>您的沉没机会成本 (工资流失+直接投资):</span>
            <strong>${opportunityCost.toFixed(2)} 万元</strong>
        </div>
        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #E2E8F0; padding-bottom: 12px; margin-bottom: 12px;">
            <span>目标达成后股权理论价值:</span>
            <strong>${equityValue.toFixed(2)} 万元</strong>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 18px;">
            <span>预期绝对净回报:</span>
            <strong style="color: ${color}">${netProfit > 0 ? '+' : ''}${netProfit.toFixed(2)} 万元</strong>
        </div>
        
        <div style="margin-top: 24px; font-size: 14px; color: #64748B;">
            <strong>💡 法务与商业提示：</strong><br>
            1. 股权价值为账面纸面财富，需注意 <strong>Vesting (成熟期)</strong> 及退出时的 <strong>清算优先权</strong> 条款。<br>
            2. 创业失败率为高概率事件，请确保您的现金流足以支撑 ${years} 年的生活底线。<br>
            3. 如果您出资 ${invest} 万，请务必将其体现为“注册资本”或“资本公积”，与合伙人签署明确的投资入股协议。
        </div>
    `;

    const resultBox = document.getElementById('careerResult');
    resultBox.innerHTML = html;
    resultBox.style.display = 'block';
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    renderCases();
});