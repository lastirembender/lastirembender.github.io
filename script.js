document.addEventListener("DOMContentLoaded", function() {
    const terminalOutput = document.getElementById('terminal-output');
    
    function formatDate() {
        const now = new Date();
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const month = months[now.getMonth()];
        const day = now.getDate();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        return `${month} ${day} ${hours}:${minutes}`;
    }

    const commands = [
        { cmd: 'dotnet new webapi -n MySpaceApi', delay: 2000, response: 'Şablon \'ASP.NET Core Web API\' oluşturuldu.\nBu şablon şunları içerir: Kimlik doğrulaması yok\n.\n.\nİşleme tamamlandı.' },
        { cmd: 'cd MySpaceApi', delay: 1000, response: '' },
        { cmd: 'dotnet add package Microsoft.EntityFrameworkCore.SqlServer', delay: 2500, response: 'Restoring packages for MySpaceApi.csproj...\nInstalling Microsoft.EntityFrameworkCore.SqlServer 7.0.0...\nPackage restored.' },
        { cmd: 'dotnet ef migrations add InitialCreate', delay: 3000, response: 'Build started...\nBuild succeeded.\nDone.' },
        { cmd: 'dotnet ef database update', delay: 2000, response: 'Applying migration \'InitialCreate\'...\nDone.' },
        { cmd: 'git init', delay: 1500, response: 'Initialized empty Git repository in C:/.../MySpaceApi/.git/' },
        { cmd: 'git add .', delay: 1000, response: '' },
        { cmd: 'git commit -m "feat: first commit"', delay: 1500, response: '[main (root-commit) 8b3c9d1] feat: first commit\n 4 files changed, 128 insertions(+)' },
        { cmd: 'touch Dockerfile', delay: 1500, response: '' },
        { cmd: `echo 'FROM mcr.microsoft.com/dotnet/sdk:7.0 AS build\nWORKDIR /source\nCOPY . . \nRUN dotnet publish "./MySpaceApi.csproj" -c Release -o /app\nFROM mcr.microsoft.com/dotnet/aspnet:7.0\nWORKDIR /app\nCOPY --from=build /app .\nENTRYPOINT ["dotnet", "MySpaceApi.dll"]' > Dockerfile`, delay: 3000, response: ''},
        { cmd: 'docker build -t myspaceapi .', delay: 4000, response: 'Building image "myspaceapi"...\n...\nSuccessfully built image myspaceapi.' },
        { cmd: 'docker run -d -p 80:80 --name my-api myspaceapi', delay: 3000, response: 'Container my-api started on port 80.' },
    ];
    let commandIndex = 0;
    
    function typeText(element, text, callback) {
        let charIndex = 0;
        const typingInterval = setInterval(() => {
            if (charIndex < text.length) {
                element.textContent += text[charIndex];
                charIndex++;
            } else {
                clearInterval(typingInterval);
                if (callback) callback();
            }
        }, 50);
    }
    
    function runCommands() {
        if (commandIndex < commands.length) {
            const currentCommand = commands[commandIndex];
            
            const commandLine = document.createElement('div');
            const promptSpan = document.createElement('span');
            promptSpan.className = 'prompt';
            promptSpan.textContent = 'guest@guest:~$ ';
            
            const typedTextSpan = document.createElement('span');
            const cursor = document.createElement('div');
            cursor.className = 'blinking-cursor';
            
            commandLine.appendChild(promptSpan);
            commandLine.appendChild(typedTextSpan);
            commandLine.appendChild(cursor);
            
            terminalOutput.appendChild(commandLine);
            
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
            
            typeText(typedTextSpan, currentCommand.cmd, () => {
                cursor.style.display = 'none';
    
                setTimeout(() => {
                    if (currentCommand.response) {
                        const outputLine = document.createElement('div');
                        const responseText = typeof currentCommand.response === 'function' 
                            ? currentCommand.response() 
                            : currentCommand.response;
                            
                        outputLine.innerHTML = `<pre>${responseText}</pre>`;
                        terminalOutput.appendChild(outputLine);
                    }
                    
                    commandIndex++;
                    runCommands();
                }, currentCommand.delay);
            });
        } else {
            const finalPromptLine = document.createElement('div');
            finalPromptLine.innerHTML = `<span class="prompt">guest@guest:~$ </span><div class="blinking-cursor"></div>`;
            terminalOutput.appendChild(finalPromptLine);
        }
    }
    runCommands();
});