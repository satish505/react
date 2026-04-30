function Child({ name, email, role, about }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p><b>Email:</b> {email}</p>
      <p><b>Role:</b> {role}</p>
      <p><b>About:</b> {about}</p>
    </div>
  );
}

export default Child;