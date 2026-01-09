import React from "react";

function ProfileCard(props) {
  return (
    <div className="card">

      <img src={props.avatar} alt="profile" />

      <h3>{props.name}</h3>
      <p>{props.bio}</p>

      <button onClick={props.onClick}>
        {props.isFollowed ? "Unfollow" : "Follow"}
      </button>

    </div>
  );
}

export default ProfileCard;
