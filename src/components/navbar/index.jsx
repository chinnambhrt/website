'use client';
'use strict';

import './style.scss';

const MenuList = [
    {
        name: 'Github',
        link: 'https://github.com/chinnambhrt'
    },
    {
        name: 'Open Source',
        link: 'https://github.com/chinnambhrt?tab=repositories'
    },
    {
        name: 'Linkedin',
        link: 'https://linkedin.com/in/chinnambhrt'
    }
];

const Navbar = () => {

    const onMenuClick = (item) => {
        window.open(item.link, '_blank');
    };

    const ui = <nav className="navbar">

        <div className="navbar-section section-right">

            <ul className="menu">

                {
                    MenuList.map((item, index) => <li className="menu-item" key={index} onClick={() => onMenuClick(item)}>
                        {item.name}
                    </li>)
                }

            </ul>

        </div>

    </nav>

    return ui;
};

export default Navbar;