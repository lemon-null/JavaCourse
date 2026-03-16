const toast = document.getElementById('toast');
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const apiUrl = new URL(body.dataset.apiUrl, window.location.href);
let experienceCache = [];

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 1800);
}

function createChip(text) {
    const span = document.createElement('span');
    span.className = 'chip';
    span.textContent = text;
    return span;
}

function fillText(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value || '';
    }
}

function renderStrengths(strengths) {
    const list = document.getElementById('strengthList');
    list.innerHTML = '';
    strengths.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);
    });
}

function renderEducation(education) {
    fillText('school', `${education.school} · ${education.degree}`);
    fillText('major', education.major);
    fillText('educationPeriod', education.period);
    fillText('gpa', `GPA：${education.gpa}`);
    fillText('ranking', education.ranking);

    const courseList = document.getElementById('courseList');
    courseList.innerHTML = '';
    education.courses.forEach((course) => courseList.appendChild(createChip(course)));
}

function renderSkills(skillCategories) {
    const skillGrid = document.getElementById('skillGrid');
    skillGrid.innerHTML = '';

    skillCategories.forEach((category) => {
        const card = document.createElement('article');
        card.className = 'skill-card';
        card.innerHTML = `
            <h3>${category.name}</h3>
            <p>${category.summary}</p>
            <div class="chip-list"></div>
        `;
        const chipList = card.querySelector('.chip-list');
        category.items.forEach((item) => chipList.appendChild(createChip(item)));
        skillGrid.appendChild(card);
    });
}

function renderProjects(projects) {
    const projectList = document.getElementById('projectList');
    projectList.innerHTML = '';

    projects.forEach((project) => {
        const card = document.createElement('article');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="project-header">
                <div>
                    <h3>${project.name}</h3>
                    <p class="meta">${project.role} · ${project.period}</p>
                </div>
                <button class="toggle-btn" type="button">查看亮点</button>
            </div>
            <p>${project.description}</p>
            <div class="project-tools">工具：${project.tools.join(' / ')}</div>
            <div class="project-details">
                <ul class="detail-list"></ul>
            </div>
        `;

        const detailList = card.querySelector('.detail-list');
        project.achievements.forEach((achievement) => {
            const li = document.createElement('li');
            li.textContent = achievement;
            detailList.appendChild(li);
        });

        const toggleButton = card.querySelector('.toggle-btn');
        toggleButton.addEventListener('click', () => {
            const expanded = card.classList.toggle('expanded');
            toggleButton.textContent = expanded ? '收起亮点' : '查看亮点';
        });

        projectList.appendChild(card);
    });
}

function createTimelineItem(item) {
    const article = document.createElement('article');
    article.className = 'timeline-item';
    article.dataset.type = item.type;
    article.innerHTML = `
        <div class="timeline-top">
            <div>
                <h3>${item.title}</h3>
                <p class="meta">${item.organization}</p>
            </div>
            <div class="meta">${item.type} · ${item.period}</div>
        </div>
        <p>${item.description}</p>
        <ul class="detail-list"></ul>
    `;

    const detailList = article.querySelector('.detail-list');
    item.highlights.forEach((highlight) => {
        const li = document.createElement('li');
        li.textContent = highlight;
        detailList.appendChild(li);
    });
    return article;
}

function renderTimeline(filter = '全部') {
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = '';

    const visibleItems = filter === '全部'
        ? experienceCache
        : experienceCache.filter((item) => item.type === filter);

    visibleItems.forEach((item) => timeline.appendChild(createTimelineItem(item)));

    if (!visibleItems.length) {
        timeline.innerHTML = '<div class="error-box">当前筛选条件下暂无内容。</div>';
    }
}

function renderCertificates(certificates, awards) {
    const certificateList = document.getElementById('certificateList');
    const awardList = document.getElementById('awardList');
    certificateList.innerHTML = '';
    awardList.innerHTML = '';

    certificates.forEach((item) => certificateList.appendChild(createChip(item)));
    awards.forEach((item) => awardList.appendChild(createChip(item)));
}

function createCopyButton(label, value) {
    const wrapper = document.createElement('div');
    wrapper.className = 'contact-item';
    wrapper.innerHTML = `
        <div class="contact-line">
            <h3>${label}</h3>
            <button class="copy-btn" type="button">复制</button>
        </div>
        <strong>${value}</strong>
    `;

    wrapper.querySelector('.copy-btn').addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(value);
            showToast(`${label} 已复制`);
        } catch (error) {
            showToast('复制失败，请手动复制');
        }
    });
    return wrapper;
}

function renderContact(contact) {
    const contactGrid = document.getElementById('contactGrid');
    const contactMini = document.getElementById('contactMini');
    const items = [
        ['手机号', contact.phone],
        ['邮箱', contact.email],
        ['所在城市', contact.city],
        ['微信', contact.wechat],
        ['GitHub', contact.github],
        ['作品链接', contact.portfolio]
    ];

    contactGrid.innerHTML = '';
    contactMini.innerHTML = '';

    items.forEach(([label, value]) => {
        contactGrid.appendChild(createCopyButton(label, value));
        const line = document.createElement('div');
        line.className = 'contact-pill';
        line.textContent = `${label}：${value}`;
        contactMini.appendChild(line);
    });
}

function renderEvaluation(items) {
    const evaluationList = document.getElementById('evaluationList');
    evaluationList.innerHTML = '';
    items.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        evaluationList.appendChild(li);
    });
}

function bindExperienceFilters() {
    const buttons = document.querySelectorAll('#experienceFilters .filter-btn');
    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            buttons.forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');
            renderTimeline(button.dataset.filter);
        });
    });
}

function bindThemeToggle() {
    const savedTheme = localStorage.getItem('resume-theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark');
        themeToggle.textContent = '浅色';
    }

    themeToggle.addEventListener('click', () => {
        const isDark = body.classList.toggle('dark');
        localStorage.setItem('resume-theme', isDark ? 'dark' : 'light');
        themeToggle.textContent = isDark ? '浅色' : '深色';
    });
}

function bindScrollSpy() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }
            navLinks.forEach((link) => {
                const active = link.getAttribute('href') === `#${entry.target.id}`;
                link.classList.toggle('active', active);
            });
        });
    }, {threshold: 0.35});

    sections.forEach((section) => observer.observe(section));
}

async function loadResume() {
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();

        fillText('name', data.name);
        fillText('title', data.title);
        fillText('targetRole', data.targetRole);
        fillText('tagline', data.tagline);
        fillText('summary', data.summary);

        experienceCache = data.experiences;
        renderStrengths(data.strengths);
        renderEducation(data.education);
        renderSkills(data.skillCategories);
        renderProjects(data.projects);
        renderTimeline();
        renderCertificates(data.certificates, data.awards);
        renderEvaluation(data.selfEvaluation);
        renderContact(data.contact);
    } catch (error) {
        document.getElementById('name').textContent = '页面加载失败';
        document.getElementById('summary').textContent = '无法读取简历数据，请检查应用是否已正常启动。';
        document.getElementById('strengthList').innerHTML = '<li class="error-box">接口加载失败，请稍后重试。</li>';
    }
}

bindThemeToggle();
bindExperienceFilters();
bindScrollSpy();
loadResume();

