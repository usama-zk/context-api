import { useContext } from "react";
import UserContext from "../context/UserContext";

const Profile = () => {
  const { user } = useContext(UserContext);
  if (!user) return;
  return <>Welcome{user.name}</>;
};

export default Profile;
