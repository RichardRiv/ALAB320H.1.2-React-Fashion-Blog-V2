import { navItems } from '../../data';

const Nav = () => {
	return (
		<>
			<nav aria-label="Main Navigation" role="navigation">
				<ul>
					{navItems.map((item, i) => (
						<NavItem key={i} item={item} />
					))}
				</ul>
			</nav>
		</>
	);
};

const NavItem = ({ item }) => {
	return (
		<>
			<li>
				<a href="">{item}</a>
			</li>
		</>
	);
};

export default Nav;
