import { createBrowserRouter } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout';
import { Loadable } from '../components/Loadable';
import { lazy } from 'react';

const HomePage = lazy(() => import('../pages/HomePage'));
const NotFoundPage = lazy(() => import('../pages/NotFound'));
const LoginPage = lazy(() => import('../pages/auth/LoginPage'));
const SignupPage = lazy(() => import('../pages/auth/SignupPage'));
const ProfileUser = lazy(() => import('../pages/ProfileUser'));
const MoviesPage = lazy(() => import('../pages/movies/MoviesPage'));
const DetailMovie = lazy(() => import('../pages/movies/DetailMovie'));
const WatchMovie = lazy(() => import('../pages/movies/WatchMovie'));
const MyWatchList = lazy(() => import('../pages/movies/MyWatchList'));
const TVShows = lazy(() => import('../pages/tv/TVShows'));
const SearchPage = lazy(() => import('../pages/SearchPage'));

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: Loadable(HomePage),
      },
      {
        path: '/profile',
        element: Loadable(ProfileUser),
      },
      {  
        path: '/movie',
        children: [
          {
            path: 'popular',
            element: Loadable(MoviesPage),
          },
          {
            path: ':id',
            element: Loadable(DetailMovie),
          },
          {
            path: ':id/watch',
            element: Loadable(WatchMovie)
          },
          {
            path: 'mylist',
            element: Loadable(MyWatchList),
          }
        ]
      },
      {
        path: 'tv',
        element: Loadable(TVShows)
      },
      {
        path: 'search',
        element: Loadable(SearchPage)
      }
    ]
  },
  {
    path: '/auth',
    children: [
      {
        path: 'login',
        element: Loadable(LoginPage),
      },
      {
        path: 'signup',
        element: Loadable(SignupPage),
      }
    ],
  },
  {
    path: '*',
    element: Loadable(NotFoundPage),
  },
]);
