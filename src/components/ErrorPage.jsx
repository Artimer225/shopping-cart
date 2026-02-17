import { Link } from 'react-router';

const ErrorPage = () => {
    return <div className='errorPage'>
        <h1>YOU'VE TOTALLY EXPLODED OUR WEBSITE! ****ING BADASS!</h1>
        <Link className='errorLink' to='/'>
            CLICK HERE TO RETURN TO THE HOME PAGE!
        </Link>
    </div>
}

export default ErrorPage;