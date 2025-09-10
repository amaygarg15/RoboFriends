import React, {Component} from 'react';
import CardList from './CardList';
import {robots} from './robots';
import SearchBox from './SearchBox';
import Scroll from './Scroll'
import './App2.css'
import ErrorBoundary from './ErrorBoundary'

class App2 extends Component {
	constructor() {
		super()
		this.state = {
			robots: [],
	        searchfield: ''
		}
	}

	componentDidMount(){
		fetch('https://jsonplaceholder.typicode.com/users')
			.then(response => response.json())
		    .then(users => this.setState({robots:users}));
	}
	onSearchChange = (event) => {
		this.setState({searchfield: event.target.value})
		console.log('searchfield:', event.target.value);

	}
	
	render() {
		const{robots, searchfield} = this.state;
		const filteredRobots = robots.filter(robot =>{
			return robot.name.toLowerCase().includes(searchfield.toLowerCase());
		})
		if(!robots.length){
			return<h1>Loading...</h1>
		} else {
			return(
				<div className = 'tc'>
					<h1 className='f1'>RoboFriends</h1>
					<SearchBox searchfield = {searchfield} searchChange={this.onSearchChange}/>
					<Scroll>
						<ErrorBoundary>
							<CardList robots = {filteredRobots}/>
						</ErrorBoundary>
					</Scroll>
				</div>
			);
		}
	}
}

export default App2;

/*order of execution
constructor
render
componentDidMount*/