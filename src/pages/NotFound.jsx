import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <Link to="/signin">Go to Sign In</Link>
    </div>
  );
}

export default NotFound;