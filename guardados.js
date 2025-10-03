import { Serie } from "./series.js";

Init();

function Init()
{
    let series = [];
    let seriesList = JSON.parse(localStorage.getItem('seriesList')) ?? [];
    console.log(series);

    if(seriesList.length > 0)
    {
        for(let i = 0; i < seriesList.length; i++)
        {
            let serie = Serie.createFromJsonString(JSON.stringify(seriesList[i]));            
            let newHtmlSerie = serie.createHtmlElement();
            document.getElementById('series').appendChild(newHtmlSerie);
        }
    }

    //----------

    setButtonsMechanics();
}

function setButtonsMechanics()
{
    document.getElementById('sort_id').addEventListener('click', ()=>
    {
        OrdernarPorID();
    });
    document.getElementById('sort_name').addEventListener('click', ()=>
    {
        OrdernarPorNombre();
    });
}

function OrdernarPorID()
{
    let parentNode = document.getElementById('series');
    let series = Array.from(document.getElementsByClassName('serie_span'));
    let newSeries = [];

    parentNode.innerHTML = '';
    series.sort((a, b)=>
    {
        if(a.dataset.serieid > b.dataset.serieid)
        {
            return 1;
        }
        return 0;
    });    

    for(let i = 0; i < series.length; i++)
    {        
        parentNode.appendChild(series[i]);
    }
}

function OrdernarPorNombre()
{
        let parentNode = document.getElementById('series');
    let series = Array.from(document.getElementsByClassName('serie_span'));
    let newSeries = [];

    parentNode.innerHTML = '';
    series.sort((a, b)=>
    {
        if(a.dataset.title > b.dataset.title)
        {
            return 1;
        }
        return 0;
    });    

    for(let i = 0; i < series.length; i++)
    {        
        parentNode.appendChild(series[i]);
    }
}