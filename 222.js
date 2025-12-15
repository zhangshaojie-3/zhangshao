// 落叶效果实现
document.addEventListener('DOMContentLoaded', function() {
    const leavesContainer = document.getElementById('leavesContainer');
    const leafCount = 25; // 落叶数量
    
    // 创建落叶元素
    for (let i = 0; i < leafCount; i++) {
        createLeaf(i);
    }
    
    function createLeaf(index) {
        const leaf = document.createElement('div');
        leaf.className = 'leaf';
        leaf.id = 'leaf-' + index;
        
        // 随机初始位置
        const startX = Math.random() * 100; // 水平位置百分比
        const startY = -30; // 从屏幕上方开始
        
        // 随机大小
        const size = 20 + Math.random() * 25;
        leaf.style.width = size + 'px';
        leaf.style.height = size + 'px';
        
        // 随机颜色（秋天的颜色）
        const leafColors = ['#e67e22', '#d35400', '#f39c12', '#f1c40f'];
        const randomColor = leafColors[Math.floor(Math.random() * leafColors.length)];
        
        // 创建SVG落叶图标
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("width", size);
        svg.setAttribute("height", size);
        
        const path = document.createElementNS(svgNS, "path");
        // 创建不同的叶子形状
        let leafPath;
        const leafType = Math.floor(Math.random() * 3);
        
        switch(leafType) {
            case 0:
                // 枫叶形状
                leafPath = "M12,3c-4.97,0-9,4.03-9,9c0,0.46,0.04,0.92,0.11,1.37c0.59,3.74,2.47,6.95,5.22,9.12C9.73,22.67,10.81,23,12,23 s2.27-0.33,3.28-0.89c2.75-2.17,4.63-5.38,5.22-9.12C20.96,12.92,21,12.46,21,12C21,7.03,16.97,3,12,3z";
                break;
            case 1:
                // 橡树叶形状
                leafPath = "M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10s10-4.48,10-10S17.52,2,12,2z M12,20c-4.42,0-8-3.58-8-8 c0-0.68,0.09-1.34,0.25-1.97L7.4,14.3c0.33,0.71,1.03,1.2,1.85,1.2c1.1,0,2-0.9,2-2c0-0.82-0.49-1.52-1.2-1.85l3.67-3.67 C13.66,7.09,14.32,7,15,7c4.42,0,8,3.58,8,8C23,16.42,19.42,20,15,20C13.84,20,12.74,19.77,11.74,19.35L12,20z";
                break;
            default:
                // 简单叶子形状
                leafPath = "M12,3c-4.42,0-8,3.58-8,8c0,1.5,0.5,2.9,1.3,4.1c1.2,1.8,2.8,3.2,4.7,4c1.9-0.8,3.5-2.2,4.7-4 C19.5,13.9,20,12.5,20,11C20,6.58,16.42,3,12,3z";
        }
        
        path.setAttribute("d", leafPath);
        path.setAttribute("fill", randomColor);
        svg.appendChild(path);
        leaf.appendChild(svg);
        
        // 随机旋转
        const rotation = Math.random() * 360;
        leaf.style.transform = `rotate(${rotation}deg)`;
        
        // 随机透明度
        leaf.style.opacity = 0.6 + Math.random() * 0.4;
        
        leavesContainer.appendChild(leaf);
        
        // 开始落叶动画
        animateLeaf(leaf, startX, startY, index);
    }
    
    function animateLeaf(leaf, startX, startY, index) {
        // 随机动画持续时间
        const duration = 10 + Math.random() * 20; // 10-30秒
        
        // 随机水平移动距离
        const horizontalMove = -20 + Math.random() * 40; // -20% 到 20%
        
        // 随机旋转动画
        const rotationStart = parseFloat(leaf.style.transform.replace('rotate(', '').replace('deg)', '')) || 0;
        const rotationEnd = rotationStart + (Math.random() > 0.5 ? 360 : -360) * (2 + Math.random() * 3);
        
        // 关键帧动画
        const keyframes = [
            { 
                transform: `translate(${startX}vw, ${startY}px) rotate(${rotationStart}deg)`,
                opacity: leaf.style.opacity
            },
            { 
                transform: `translate(${startX + horizontalMove}vw, 100vh) rotate(${rotationEnd}deg)`,
                opacity: 0
            }
        ];
        
        const options = {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.42, 0, 0.58, 1)',
            delay: index * 300, // 错开开始时间
            fill: 'forwards'
        };
        
        // 应用动画
        leaf.animate(keyframes, options);
        
        // 动画结束后重新开始
        setTimeout(() => {
            // 重置位置
            leaf.style.opacity = 0.6 + Math.random() * 0.4;
            
            // 重新开始动画
            animateLeaf(leaf, Math.random() * 100, -30, 0);
        }, duration * 1000);
    }
    
    // 控制台输出欢迎信息
    console.log("欢迎来到我的个人网站！落叶效果已启用。");
    console.log("落叶数量: " + leafCount);
    
    // 添加交互效果：点击落叶会改变颜色
    document.addEventListener('click', function(e) {
        if (e.target.closest('.leaf')) {
            const leaf = e.target.closest('.leaf');
            const leafColors = ['#e67e22', '#d35400', '#f39c12', '#f1c40f', '#e74c3c', '#2ecc71'];
            const randomColor = leafColors[Math.floor(Math.random() * leafColors.length)];
            
            const path = leaf.querySelector('path');
            if (path) {
                path.setAttribute('fill', randomColor);
            }
        }
    });
});