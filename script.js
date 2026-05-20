const input = document.querySelector('.input-text');
const ul = document.querySelector('.repos');

let allRepositories = [];

function renderRepositories(repos, filter) {
    ul.innerHTML = '';

    const filteredRepos = repos.filter(repo => {
        if (filter) {
            return repo.name.includes(filter);
        }
        return true;
    });

    filteredRepos.forEach(repo => {
        const li = document.createElement('li');
        li.textContent = repo.name;
        ul.appendChild(li);
    });
}

fetch('https://api.github.com/users/marcelgs13/repos')
    .then(res => res.json())
    .then(repos => {
        allRepositories = repos;
        renderRepositories(allRepositories, '');
    });

input.addEventListener('input', (event) => {
    const filter = event.target.value;
    renderRepositories(allRepositories, filter);
});