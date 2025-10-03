export class Serie
{
    constructor(id, url, name, language, genres, image)
    {
        this.id = id;
        this.url = url;
        this.name = name;
        this.language = language;
        this.genres = genres; // array
        this.image = image;
    }

    // Instance methods
    toJsonString()
    {
        return JSON.stringify( this );
    }

    createHtmlElement()
    {
        let htmlElement = document.createElement('span');
        
        let name = document.createElement('h1');
        let language = document.createElement('p');
        let genres = document.createElement('span');
        let image = document.createElement('img');

        htmlElement.append(name, language, genres, image);

        name.textContent = `Titulo: ${this.name}`;
        language.textContent = this.language;
        image.src = this.image.medium;
        image.classList = 'w-[100px] cursor-pointer';

        for(let i = 0; i < this.genres.length; i++)
        {
            let p = document.createElement('p');
            p.textContent += this.genres[i];
            genres.appendChild(p);
        }

        htmlElement.classList = 'bg-slate-400 border border-slate-200 border-1 p-2 my-2 flex flex-col w-[500px] min-h-[100px] rounded-md duration-500 hover:bg-yellow-400';
        image.addEventListener('click', ()=>
        {
           window.open(this.url, '_blank');
        });

        let button = document.createElement('button');
        htmlElement.appendChild(button);
        button.textContent = 'Guardar';
        button.classList = 'bg-green-500 hover:bg-orange-400 cursor-pointer rounded-md p-2 mt-2';
        button.addEventListener('click', ()=>
        {
            Serie.guardarSerie(this);
        });

        htmlElement.dataset.serieid = this.id;
        htmlElement.dataset.title = this.name;
        htmlElement.classList.add('serie_span');

        return htmlElement;
    }

    static createFromJsonString(json)
    {        
        let obj = JSON.parse(json);
        return new Serie(
            obj.id,
            obj.url,
            obj.name,
            obj.language,
            obj.genres,
            obj.image
        );
    }

    static guardarSerie(serie)
    {        
        let seriesList = JSON.parse(localStorage.getItem('seriesList')) ?? [];

        if(seriesList.length > 0)
        {
            for(let i = 0; i < seriesList.length; i++)
            {                
                if(seriesList[i]['id'] == serie.id)
                {
                    return;
                }
            }
            seriesList.push(serie);
        }
        else
        {
            seriesList.push(serie);
        }
        localStorage.setItem('seriesList', JSON.stringify(seriesList));
    }
}