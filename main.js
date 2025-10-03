import { Serie } from "./series.js";

let serieActual = 0;

Init();

// -------------------------------------------

async function Init()
{
    FetchSeries();
    setButtonsMechanics();
}

// -------------------------------------------

async function FetchSeries(forward = true)
{
    let series = [];
    let count = serieActual;

    if(forward)
    {
        for(let i = serieActual; i < serieActual + 6; i++)
        {        
            let svResponse = await fetch(`https://api.tvmaze.com/shows/${i+1}`);
            if(svResponse.ok)
            {
                let serie = await svResponse.json();
                series.push(serie);
                count++;
            }
            else
            {
                let svResponse = await fetch(`https://api.tvmaze.com/shows/${i+2}`);
                let serie = await svResponse.json();
                series.push(serie);
                count++;
            }
        }
    }
    else
    {
        for(let i = serieActual; i > serieActual - 6; i--)
        {        
            let svResponse = await fetch(`https://api.tvmaze.com/shows/${i-1}`);
            if(svResponse.ok)
            {
                let serie = await svResponse.json();
                series.push(serie);
                count--;
            }
            else
            {
                let svResponse = await fetch(`https://api.tvmaze.com/shows/${i-2}`);
                let serie = await svResponse.json();
                series.push(serie);
                count--;
            }
        }
    }
    serieActual = count;

    if(series)
    {
        for(let i = 0; i < series.length; i++)
        {
            let newSerie = Serie.createFromJsonString(JSON.stringify(series[i]));            
            let newHtmlSerie = newSerie.createHtmlElement();
            document.getElementById('series').appendChild(newHtmlSerie);
        }
    }
    console.log(series);
}

async function paginaSiguiente()
{
    document.getElementById('series').innerHTML = '';
    FetchSeries();    
}

function paginaAnterior()
{    
    if(serieActual >= 7)
    {
        document.getElementById('series').innerHTML = '';
        FetchSeries(false);
    }
}

function setButtonsMechanics()
{
    document.getElementById('siguiente_btn').addEventListener('click', ()=>(paginaSiguiente()));
    document.getElementById('anterior_btn').addEventListener('click', ()=>(paginaAnterior()));
}