export default class LevelUpScreen {
    constructor(game) {
        this.game = game;
        this.container = document.createElement('div');
        this.container.id = 'level-up-screen';
        this.container.style.position = 'absolute';
        this.container.style.top = '0';
        this.container.style.left = '0';
        this.container.style.width = '100%';
        this.container.style.height = '100%';
        this.container.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        this.container.style.display = 'none';
        this.container.style.flexDirection = 'column';
        this.container.style.alignItems = 'center';
        this.container.style.justifyContent = 'center';
        this.container.style.color = 'white';
        this.container.style.zIndex = '100';

        this.title = document.createElement('h1');
        this.title.innerText = 'LEVEL UP!';
        this.container.appendChild(this.title);

        this.cardsContainer = document.createElement('div');
        this.cardsContainer.style.display = 'flex';
        this.cardsContainer.style.gap = '20px';
        this.cardsContainer.style.marginTop = '20px';
        this.container.appendChild(this.cardsContainer);

        document.getElementById('ui-layer').appendChild(this.container);
    }

    show() {
        this.container.style.display = 'flex';
        this.generateOptions();
    }

    hide() {
        this.container.style.display = 'none';
        this.game.resumeGame();
    }

    generateOptions() {
        this.cardsContainer.innerHTML = '';

        // Mock options for MVP
        const options = [
            { name: 'Whip', desc: 'Increase damage by 10%', type: 'weapon', id: 'whip' },
            { name: 'Magic Wand', desc: 'Add +1 projectile', type: 'weapon', id: 'wand' },
            { name: 'Spinach', desc: 'Increase damage by 10%', type: 'passive', id: 'spinach' }
        ];

        options.forEach(opt => {
            const card = document.createElement('div');
            card.style.border = '2px solid white';
            card.style.padding = '20px';
            card.style.cursor = 'pointer';
            card.style.width = '200px';
            card.style.textAlign = 'center';
            card.style.backgroundColor = '#333';

            const title = document.createElement('h3');
            title.innerText = opt.name;
            card.appendChild(title);

            const desc = document.createElement('p');
            desc.innerText = opt.desc;
            card.appendChild(desc);

            card.onclick = () => {
                console.log(`Selected ${opt.name}`);
                // TODO: Apply upgrade effect
                this.hide();
            };

            this.cardsContainer.appendChild(card);
        });
    }
}
