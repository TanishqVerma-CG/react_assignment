import { useState, useEffect } from 'react'

const skills = [
  { id: 1, name: 'JavaScript' },
  { id: 2, name: 'React' },
  { id: 3, name: 'CSS' },
  { id: 4, name: 'Node.js' },
]

function ProfileCard({ name, bio, status }) {
  const [likes, setLikes] = useState(0)
  const [showMore, setShowMore] = useState(false)

  useEffect(() => {
    document.title = `${name} — ${likes} likes`
  }, [name, likes])

  return (
    <div className="card">
      <h2>{name}</h2>
      <p className="bio">{bio}</p>
      {showMore && (
        <p className="bio">I love building things for the web and learning new technologies every day. Always curious, always growing.</p>
      )}
      <p className="status-display">{status}</p>
      <ul>
        {skills.map(skill => (
          <li key={skill.id}>{skill.name}</li>
        ))}
      </ul>
      <div className="actions">
        <button className="btn btn-like" onClick={() => setLikes(likes + 1)}>♥ Like</button>
        <span className="likes-count">{likes} likes</span>
        <button className="btn btn-toggle" onClick={() => setShowMore(!showMore)}>
          {showMore ? 'Show less' : 'Show more'}
        </button>
      </div>
    </div>
  )
}

export default ProfileCard
