document.addEventListener("DOMContentLoaded", function() {
    const container = document.querySelector('.tech-stack-container');

    const techStack = [
        { id: 'backend', title: 'Backend', techs: ['.NET', 'Node.js'] },
        { id: 'database', title: 'Database', techs: ['SQL Server', 'PostgreSQL', 'MongoDB'] },
        { id: 'frontend', title: 'Frontend', techs: ['React', 'HTML/CSS/JS'] },
        { id: 'devops', title: 'DevOps', techs: ['Docker', 'Kubernetes', 'CI/CD'] },
        { id: 'others', title: 'Others', techs: ['Git', 'Linux'] }
    ];

    const containerSize = { width: container.offsetWidth, height: container.offsetHeight };
    const radius = Math.min(containerSize.width, containerSize.height) / 3;
    const center = { x: containerSize.width / 2, y: containerSize.height / 2 };

    const nodes = [];

    techStack.forEach((tech, index) => {
        const angle = (index / techStack.length) * 2 * Math.PI;
        const x = center.x + radius * Math.cos(angle);
        const y = center.y + radius * Math.sin(angle);

        const node = document.createElement('div');
        node.className = 'tech-node';
        node.id = `node-${tech.id}`;
        node.style.left = `${x - 75}px`; // 75px, node genişliğinin yarısı
        node.style.top = `${y - 75}px`;  // 75px, node yüksekliğinin yarısı

        const title = document.createElement('div');
        title.className = 'tech-node-title';
        title.textContent = tech.title;

        const list = document.createElement('ul');
        list.className = 'tech-node-list';
        tech.techs.forEach(t => {
            const li = document.createElement('li');
            li.textContent = t;
            list.appendChild(li);
        });

        node.appendChild(title);
        node.appendChild(list);
        container.appendChild(node);
        nodes.push({ element: node, x, y });
    });

    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            const node1 = nodes[i];
            const node2 = nodes[j];

            const dx = node2.x - node1.x;
            const dy = node2.y - node1.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const angle = Math.atan2(dy, dx) * 180 / Math.PI;

            const edge = document.createElement('div');
            edge.className = 'tech-edge';
            edge.style.width = `${distance}px`;
            edge.style.left = `${node1.x}px`;
            edge.style.top = `${node1.y}px`;
            edge.style.transform = `rotate(${angle}deg)`;
            
            container.appendChild(edge);
        }
    }
});