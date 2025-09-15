document.addEventListener("DOMContentLoaded", function() {
    const postList = document.getElementById('post-list');
    const postTitle = document.getElementById('post-title');
    const postBody = document.getElementById('post-body');

    const posts = [
        { title: 'Test', file: 'posts/test-post.md' },
    ];

    posts.forEach(post => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = '#';
        a.textContent = post.title;
        a.setAttribute('data-file', post.file);
        li.appendChild(a);
        postList.appendChild(li);
    });

    postList.addEventListener('click', function(e) {
    e.preventDefault();
    const target = e.target;
    if (target.tagName === 'A') {
        const filePath = target.getAttribute('data-file');

        // fetch API ile .md dosyasını yükle
        fetch(filePath)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Post not found or network error');
                }
                return response.text();
            })
            .then(markdown => {
                // Markdown içeriğini HTML'e çevir
                const htmlContent = marked.parse(markdown);

                // Markdown içinde başlık varsa onu ayır ve kullan
                // Başlığı otomatik olarak bulmak için bu kısım opsiyoneldir
                const firstLine = markdown.split('\n')[0];
                const title = firstLine.startsWith('# ') ? firstLine.substring(2) : 'No Title';

                postTitle.textContent = title;
                postBody.innerHTML = htmlContent;
            })
            .catch(error => {
                console.error('An error occurred while loading the post:', error);
                postTitle.textContent = 'Error: Post could not be loaded';
                postBody.innerHTML = '<p>Sorry, the post you are looking for could not be found.</p>';
            });
    }
    });

    // Sayfa yüklendiğinde ilk yazıyı otomatik olarak yükle
    if (posts.length > 0) {
        fetch(posts[0].file)
            .then(response => response.text())
            .then(markdown => {
                const htmlContent = marked.parse(markdown);

                const firstLine = markdown.split('\n')[0];
                const title = firstLine.startsWith('# ') ? firstLine.substring(2) : 'Başlık Yok';

                postTitle.textContent = title;
                postBody.innerHTML = htmlContent;
            });
    }
});