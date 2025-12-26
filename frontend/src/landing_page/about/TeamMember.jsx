// TeamMember.jsx
function TeamMember({ image, name, role }) {
  return (
    <div className="col-md-4 text-center mb-5">
      <img
        src={image}
        alt={name}
        className=" rounded-circle teamMemberImg mb-3"
      />
      <p className="fw-semibold mb-1">{name}</p>
      <p className="text-muted mb-2">{role}</p>
    </div>
  );
}

export default TeamMember;
