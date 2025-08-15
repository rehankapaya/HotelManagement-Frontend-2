import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Applayout from './pages/Applayout'
import Singup from './pages/Auth/Singup'
import Login from './pages/Auth/Login'
import DashboardLayout from './commponent/DashboardLayout'
import CreateEventExpos from './pages/Events/CreateEventExpos'
import ShowEventExpos from './pages/Events/ShowEventExpos'
import ScheduleEvent from './pages/Events/ScheduleEventExpos'
import ExhibitorRegistrationPage from './pages/Exhibitors/ExhibitorRegistration'
import ContactExhibitors from './pages/Exhibitors/ContactExhibitors'
import BoothManagement from './pages/Exhibitors/BoothManagement'
import Registration from './pages/Attendees/Registration'
import AttendeeSchedule from './pages/Attendees/AttendeeSchedule'
import AttendeeExhibitors from './pages/Attendees/AttendeeExhibitors'
import CreateSchedule from './pages/Schedule Management/CreateSchedule'
import RequestExpo from './pages/Exhibitors/RequestExpo'
import RegisterExpo from './pages/Exhibitors/RegisterExpo'
import Analytics from './pages/Exhibitors/Analytics'
import UsersPage from './pages/UserManagement/USersPage'
import ChatPage from './pages/Chat/ChatPage'
import ForgotPassword from './pages/Auth/ForgotPassword'
import DashboardPage from './commponent/DashboardPage'
import Home from './pages/website/Home'
import About from './pages/website/About'
import ContactForm from './pages/website/Contact'
import Events from './pages/website/Events'
import EventDetails from './pages/website/EventDetails'
import UserContact from './pages/website/UserContact'
import GeminiPage from './pages/chatbot/GeminiPage'


export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Applayout />,
      children:[
        {
          path: "/",
          element:<Home/>
        },
         {
          path: "/about",
          element:<About/>
        },{
          path: "/contact",
          element:<ContactForm/>
        },
        {
          path: "/events",
          element:<Events/>
        },
         {
          path: "/events/:id",
          element:<EventDetails/>
        },
         {
          path: "/exhibitors",
          element:<UserContact/>
        },
        {
          path: "/chatbot",
          element: <GeminiPage/>
        }
      ]
    },
    {
      path: "/singup",
      element: <Singup />
    },
    {
      path: "/login",
      element: <Login />
    },
    {
      path: "/forgot-password",
      element: <ForgotPassword />
    },
    {
      path: "/dashboard",
      element: <DashboardLayout />,
      children: [
        {
          path: "",
          element: <DashboardPage />

        },
        {
          path: "create-event", // Nested path for Create Event
          element: <CreateEventExpos />,
        },
        {
          path: "show-event", // Nested path for Create Event
          element: <ShowEventExpos />,
        },
       
        {
          path: "schedule-event", // Nested path for Create Event
          element: <ScheduleEvent />
        },
        {
          path: "exhibitor-requests", // Nested path for Create Event
          element: <ExhibitorRegistrationPage />
        },
        {
          path: "contact-exhibitors", // Nested path for Create Event
          element: <ContactExhibitors />
        },
        {
          path: "booth-management", // Nested path for Create Event
          element: <BoothManagement />
        },
        {
          path: "attendee-registration", // Nested path for Create Event
          element: <Registration />
        },
        {
          path: "attendee-schedule", // Nested path for Create Event
          element: <AttendeeSchedule />
        },
        {
          path: "attendee-exhibitors", // Nested path for Create Event
          element: <AttendeeExhibitors />
        },
        {
          path: "create-schedule", // Nested path for Create Event
          element: <CreateSchedule />
        },
        {
          path: 'requestexpo',
          element: <RequestExpo />
        },
        {
          path: 'registerexpo/:id',
          element: <RegisterExpo />
        }
        ,

        {
          path: 'users',
          element: <UsersPage />
        },

        {
          path: 'analytics',
          element: <Analytics />
        }
        ,

        {
          path: 'chat',
          element: <ChatPage />
        }

      ],
    },

  ])
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}
