const nodesData = [
    {
        id: 1,
        type: 'note',
        title: 'New Note',
        x: 400,
        y: 150,
        color: 'var(--accent-note)',
        icon: 'fas fa-bars-staggered'
    },
    {
        id: 2,
        type: 'plan',
        title: 'New Plan',
        x: 400,
        y: 450,
        color: 'var(--accent-plan)',
        icon: 'fas fa-bezier-curve',
        footerBtn: 'Plan done'
    },
    {
        id: 3,
        type: 'note',
        title: 'New Note',
        x: 600,
        y: 600,
        color: 'var(--accent-note)',
        icon: 'fas fa-bars-staggered'
    }
];

function renderNodes() {
    const canvas = document.getElementById('canvas');
    const existingNodes = canvas.querySelectorAll('.node');
    existingNodes.forEach(node => node.remove());

    nodesData.forEach(node => {
        const nodeEl = document.createElement('div');
        nodeEl.className = 'node';
        nodeEl.style.left = `${node.x}px`;
        nodeEl.style.top = `${node.y}px`;
        nodeEl.style.borderLeft = `4px solid ${node.color}`;

        nodeEl.innerHTML = `
            <div class="node-header">
                <i class="${node.icon} node-type-icon" style="color: ${node.color}"></i>
                <span class="node-type-label">${node.type}</span>
            </div>
            <div class="node-title">${node.title}</div>
            ${node.footerBtn ? `
                <div class="node-footer">
                    <button class="node-btn"><i class="far fa-check-circle"></i> ${node.footerBtn}</button>
                </div>
            ` : ''}
        `;

        canvas.appendChild(nodeEl);
    });
}

function initEventListeners() {
    const leftSidebar = document.getElementById('leftSidebar');
    const rightSidebar = document.getElementById('rightSidebar');
    const toggleLeft = leftSidebar.querySelector('.toggle-sidebar');
    const closeRight = document.getElementById('closeDetails');

    toggleLeft.addEventListener('click', () => {
        leftSidebar.classList.toggle('collapsed');
        const icon = toggleLeft.querySelector('i');
        if (leftSidebar.classList.contains('collapsed')) {
            icon.className = 'fas fa-chevron-right';
        } else {
            icon.className = 'fas fa-chevron-left';
        }
    });

    closeRight.addEventListener('click', () => {
        rightSidebar.classList.add('collapsed');
    });

    // Node interaction (simple highlight)
    document.getElementById('canvas').addEventListener('click', (e) => {
        const node = e.target.closest('.node');
        if (node) {
            document.querySelectorAll('.node').forEach(n => n.style.boxShadow = '');
            node.style.boxShadow = `0 0 0 2px var(--accent-task), 0 15px 40px rgba(0, 0, 0, 0.5)`;
            rightSidebar.classList.remove('collapsed');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderNodes();
    initEventListeners();
});
