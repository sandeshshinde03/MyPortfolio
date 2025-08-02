document.addEventListener("DOMContentLoaded", function () {
    const projects = [
        {
            title: "Lip Reading System Using Deep Learning",
            description: "A Python-based system that recognizes speech from visual lip movements using TensorFlow and OpenCV. It includes video preprocessing, grayscale conversion, and frame extraction, with CNN for feature extraction and LSTM for sequence modeling in real time.",
            link: "https://github.com/sandeshshinde03/Lip_Reading_project",
            image: "IMG/lip reading system.png"
        },
        {
            title: "General Store Management System",
            description: "A Java-based desktop application built using Swing and JDBC for managing store inventory and billing. It features product CRUD, stock updates, low-stock alerts, and daily bill reports, integrated with a MySQL database in MVC structure.",
            link: "https://github.com/sandeshshinde03/GeneralStoreSystem",
            image: "IMG/General Store System.png"
        },
        {
            title: "Brick Breaker Game",
            description: "A Java arcade-style game using Swing and AWT, featuring paddle and ball mechanics with brick-breaking gameplay. Includes responsive controls, real-time collision detection, smooth movement, and a clean, user-friendly interface.",
            link: "https://github.com/sandeshshinde03/Brick-Breaker-Game",
            image: "IMG/Brick Breaker Game.png"
        }
    ];

    const projectList = document.getElementById('project-list');

    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'col-md-4 mb-4';
        projectCard.innerHTML = `
            <div class="card project-card h-100">
                <img src="${project.image}" class="card-img-top" alt="${project.title}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${project.title}</h5>
                    <p class="card-text flex-grow-1">${project.description}</p>
                    <a href="${project.link}" class="btn btn-primary mt-auto">View Project</a>
                </div>
            </div>
        `;
        projectList.appendChild(projectCard);
    });
});
