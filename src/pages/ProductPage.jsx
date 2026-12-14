import React from 'react';
import { Lamp } from './Lamp.jsx';
import { Stand } from './Stand.jsx';
import { Organizer } from './Organizer.jsx';
import { Mug } from './Mug.jsx';
import { Backpack } from './Backpack.jsx';
import { Headphones } from './Headphones.jsx';

const pages = {lamp:Lamp,stand:Stand,organizer:Organizer,mug:Mug,backpack:Backpack,headphones:Headphones};
export function ProductPage({id,...props}){const Page=pages[id];return Page ? <Page {...props}/> : <p>Товар не найден. <a href="catalog.html">В каталог</a></p>;}
