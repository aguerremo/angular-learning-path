import { Routes } from '@angular/router';
import { Counter } from './pages/counter/counter';
import { HeroPageComponentHtml } from './pages/hero/hero-page.component.html/hero-page.component.html';
import { errorContext } from 'rxjs/internal/util/errorContext';
import { DragonBall } from './pages/dragonball/dragonball';
import { DragonBallSuper } from './pages/dragonball-super/dragonball-super';

export const routes: Routes = [
  { path:'',
    component:Counter
  },
  {
    path:'hero',
    component:HeroPageComponentHtml
  },
  {
    path:'dragonball',
    component:DragonBall
  },
   {
    path:'dragonballsuper',
    component:DragonBallSuper
  },
  {
    path:'**',
    redirectTo: ''
  }

];
