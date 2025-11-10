import { Component } from 'react';
class Navigation extends Component {

    render() {
        let nom = "mouad"
        return <div> <p>{nom}</p>
        <a href="#home">Home</a>
        <a href="#About">About</a>
        
        </div>;
    }
}
export default Navigation;
