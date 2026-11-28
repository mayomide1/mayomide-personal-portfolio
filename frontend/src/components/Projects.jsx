import { useEffect, useState } from "react";
import axios from "axios";
import "../css/Projects.css";

import { BsBoxArrowUpRight } from "react-icons/bs";
import { VscFolderActive } from "react-icons/vsc";
const api = import.meta.env.VITE_API_URL;

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleRenderPosts() {
    try {
      setLoading(true);
      const response = await axios.get(`${api}/posts`);
      console.log(response.data);
      setProjects(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    handleRenderPosts();
  }, []);

  const PROJECTS = [
    {
      img: "https://res.cloudinary.com/djp0xcpzx/image/upload/WhatsApp_Image_2026-11-28_at_1.00.57_PM_h6uvw3.jpg",
      title: "Kobo",
      description: `Kobo is a full-stack finance tracker designed to seamlessly log income and expenses, track real-time balance, and manage their account.`,
      link: "https://kobo-xyz.vercel.app/",
    },
    {
      img: "https://res.cloudinary.com/djp0xcpzx/image/upload/Eod-balancing_x1wc8m.png",
      title: "EOD Balancing",
      description: `EOD Balancing is a simple cash and POS balancing tool designed to help businesses track daily cash capital, 
        sales, POS transactions, remaining balances, and profit or loss. 
        It automatically calculates the day's figures and generates a clear breakdown of the results.`,
      link: "https://eod-balancing.vercel.app/",
    },
    {
      img: "https://res.cloudinary.com/djp0xcpzx/image/upload/v1795868781/binge-tracker_gezhcc.png",
      title: "Binge Tracker",
      description: `Binge Tracker is a simple web app for keeping track of TV shows and
            episodes watched. Users can add shows, record episode counts, search
            their watchlist, and monitor their overall viewing progress.`,
      // link: "https://binge-tracker-iota.vercel.app",
      link: "#",
    },
    {
      img: "https://res.cloudinary.com/djp0xcpzx/image/upload/EventEase_fg32m5.jpg",
      title: "EventEase",
      description: `EventEase is a full-featured, web-based event ticketing and
            management platform I built specifically for campus and small-scale
            events. It bridges the gap between organizers and attendees by
            providing a seamless, all-in-one solution for creating, promoting,
            and booking events.`,
      link: "#",
    },
    {
      img: "https://res.cloudinary.com/djp0xcpzx/image/upload/devfinder_nmb4xb.png",
      title: "DevFinder",
      description: `DevFinder is a responsive website that allows you to instantly
            discover any developer's GitHub profile. Simply enter the GitHub
            username of the developer and view their name, username, bio,
            numbers of repositories, followers and location. Perfect for
            developers, recruiters and students looking for inspiration, or
            collaboration`,
      link: "https://dev-finder-com.vercel.app/",
    },
    {
      img: "https://res.cloudinary.com/djp0xcpzx/image/upload/movie-app_n0iy9e.png",
      title: "FilmSpot",
      description: `FilmSpot is a movie discovery web application that allows users to
            explore both newly released and older movies. It integrates with a
            movie API to fetch real-time data and presents it in a clean,
            responsive, and user-friendly interface.`,
      link: "https://film-spot-1.vercel.app/",
    },
    {
      img: "https://res.cloudinary.com/djp0xcpzx/image/upload/weather-app_uoeb4r.jpg",
      title: "Weather App",
      description: `A responsive weather application that allows users to search for any
            city and view real-time weather information such as temperature,
            weather conditions, humidity, and wind speed. The app fetches live
            data from a weather API and presents it in a clean and user-friendly
            interface.`,
      link: "https://weather-check-1.vercel.app/",
    },
    {
      img: "https://res.cloudinary.com/djp0xcpzx/image/upload/tic-tac-toe_ctqiwc.png",
      title: "TicTacToe Game",
      description: `A classic Tic Tac Toe game built with React. Play against the
            computer in a clean, minimal and responsive interface. Built to
            strengthen my understanding of React state management and game
            logic. Built with: HTML, CSS, ReactJS`,
      link: "https://tic-tac-toe-alpha-one-23.vercel.app/",
    },
  ];
  return (
    <>
      <h2 className="about-text">
        <div className="dot"></div>
        {"WHat i have Built".toUpperCase()}
      </h2>
      <h1>
        {" "}
        <VscFolderActive style={{ color: "#A855F7" }} />
        Projects
      </h1>

      <div className="project-cards">
        {loading
          ? PROJECTS.map((project, index) => {
              return (
                <div className="project-card" key={index}>
                  <img src={project.img} />
                  <p>{project.title}</p>
                  <p>{project.description}</p>
                  <a href={project.link} target="_blank">
                    <button>Check Live Demo</button>
                  </a>
                </div>
              );
            })
          : projects.map((post) => {
              return (
                <div className="project-card" key={post._id}>
                  <img src={post.imgUrl} />
                  <p>{post.title}</p>
                  <p>{post.description}</p>
                  <a href={post.link} target="_blank">
                    <button>Check Live Demo</button>
                  </a>
                </div>
              );
            })}
      </div>
    </>
  );
};

export default Projects;
