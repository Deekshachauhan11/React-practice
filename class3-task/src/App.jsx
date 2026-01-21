import React from 'react'

const App = () => {

  const users = [
  {
    name: "Tony Stark",
    title: "Iron Man",
    profile: "https://randomuser.me/api/portraits/men/1.jpg",
    coverImage: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980",
    likesCount: 1200,
    postCount: 340,
    viewsCount: 25000,
    followed: true
  },
  {
    name: "Steve Rogers",
    title: "Captain America",
    profile: "https://randomuser.me/api/portraits/men/2.jpg",
    coverImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    likesCount: 980,
    postCount: 210,
    viewsCount: 18000,
    followed: false
  },
  {
    name: "Thor Odinson",
    title: "God of Thunder",
    profile: "https://randomuser.me/api/portraits/men/3.jpg",
    coverImage: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    likesCount: 1500,
    postCount: 400,
    viewsCount: 32000,
    followed: true
  },
  {
    name: "Bruce Banner",
    title: "Hulk",
    profile: "https://randomuser.me/api/portraits/men/4.jpg",
    coverImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    likesCount: 870,
    postCount: 190,
    viewsCount: 14000,
    followed: false
  },
  {
    name: "Natasha Romanoff",
    title: "Black Widow",
    profile: "https://randomuser.me/api/portraits/women/5.jpg",
    coverImage: "https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6",
    likesCount: 1320,
    postCount: 360,
    viewsCount: 29000,
    followed: true
  },
  {
    name: "Clint Barton",
    title: "Hawkeye",
    profile: "https://randomuser.me/api/portraits/men/6.jpg",
    coverImage: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
    likesCount: 650,
    postCount: 140,
    viewsCount: 9000,
    followed: false
  },
  {
    name: "Peter Parker",
    title: "Spider-Man",
    profile: "https://randomuser.me/api/portraits/men/7.jpg",
    coverImage: "https://images.unsplash.com/photo-1503264116251-35a269479413",
    likesCount: 2000,
    postCount: 500,
    viewsCount: 45000,
    followed: true
  },
  {
    name: "T'Challa",
    title: "Black Panther",
    profile: "https://randomuser.me/api/portraits/men/8.jpg",
    coverImage: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
    likesCount: 1750,
    postCount: 420,
    viewsCount: 38000,
    followed: true
  },
  {
    name: "Wanda Maximoff",
    title: "Scarlet Witch",
    profile: "https://randomuser.me/api/portraits/women/9.jpg",
    coverImage: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
    likesCount: 1600,
    postCount: 390,
    viewsCount: 34000,
    followed: false
  },
  {
    name: "Stephen Strange",
    title: "Doctor Strange",
    profile: "https://randomuser.me/api/portraits/men/10.jpg",
    coverImage: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c",
    likesCount: 1450,
    postCount: 310,
    viewsCount: 27000,
    followed: true
  }
];


  return (
    <div>
      {users.map(function(elem){
        return <h2>{elem.name}</h2>
      })}
    </div>
  )
}

export default App

