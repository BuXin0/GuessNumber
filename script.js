// 生成1~100的随机目标数
let goal = Math.floor(Math.random() * 1000) + 1;
// 新增：存储提交记录的数组
let guessHistory = [];

// 获取页面元素（新增historyList）
const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const feedback = document.getElementById('feedback');
const congrats = document.getElementById('congrats');
const restartBtn = document.getElementById('restartBtn');
const historyList = document.getElementById('historyList');

// 提交猜测逻辑（新增记录相关代码）
submitBtn.addEventListener('click', () => {
    const guess = parseInt(guessInput.value);

    // 输入验证
    if (isNaN(guess) || guess < 1 || guess > 1000) {
        feedback.textContent = "请输入1~1000之间的有效数字";
        return;
    }

    // 新增：记录本次提交
    guessHistory.push(`数字 ${guess}：${guess > goal ? '偏大' : guess < goal ? '偏小' : '正确'}`);
    // 更新记录显示
    historyList.innerHTML = guessHistory.join('<br>');

    // 判断猜测结果
    if (guess > goal) {
        feedback.textContent = "数值偏大";
    } else if (guess < goal) {
        feedback.textContent = "数值偏小";
    } else {
        feedback.textContent = "";
        congrats.style.display = "block";
        guessInput.disabled = true;
        submitBtn.disabled = true;
    }
    guessInput.value = "";
});

// 重新开始游戏（新增：清空记录）
restartBtn.addEventListener('click', () => {
    goal = Math.floor(Math.random() * 1000) + 1;
    congrats.style.display = "none";
    guessInput.disabled = false;
    submitBtn.disabled = false;
    feedback.textContent = "";
    // 新增：清空记录数组和显示区域
    guessHistory = [];
    historyList.innerHTML = "";
});