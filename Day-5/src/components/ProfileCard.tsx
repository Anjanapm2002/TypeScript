import React from "react";

type Person = {
  name: string;
  age: number;
};

type Contact = {
  email: string;
};

type User = Person & Contact;

type Props = {
  user: User;
};

const ProfileCard: React.FC<Props> = ({ user }) => {
  if ("email" in user) {
    return (
      <div className="card p-3 shadow mt-3">
        <h5>{user.name}</h5>
        <p>Age: {user.age}</p>
        <p>Email: {user.email}</p>
      </div>
    );
  }

  return <p className="text-danger">Invalid user data</p>;
};

export default ProfileCard;
