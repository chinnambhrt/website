
const Content = {

    Landing: {

        hero_title: 'Hi, I am John Doe',
        hero_subtitle: 'I am a Full Stack Developer',
        hero_description: `I'm a seasoned developer with a passion for building digital products.
         I specialize in building robust and scalable enterprise-grade applications using various technologies. 
         I have a strong foundation in computer science and software engineering principles.
         I am a quick learner and a team player who is always eager to learn new technologies and frameworks.`,
        hero_image: 'https://avatars.githubusercontent.com/u/22577276?v=4',
        github_url: 'https://github.com/chinnambhrt',
        linkedin_url: 'https://www.linkedin.com/in/chinnambhrt',
        resume_url: 'https://drive.google.com/file/d/1B7nK1Vp7U0l1YcY4J9n6R1mZ9YVpJw0j/view?usp=sharing'

    },

    Projects: {

        OpenSourceProjects: [

            {
                name: 'Velocity SMTP Server',
                description: `A simple SMTP server written in Node.js, with a focus on simplicity and ease to use it. It is designed to act as Incoming SMTP server.
                However, it is in the roadmap to add support for Outgoing SMTP server as well.`,
                url: `https://github.com/chinnambhrt/velocity`,
            },

            {
                name: 'SPF Checker',
                description: `A simple tool to validate the SPF for the incoming connections for Velocity server. This library implements most of the RFC 6652. 
                It is built using Node.js and uses the node DNS module to resolve the SPF record of a domain.`,
                url: `https://github.com/chinnambhrt/spf-checker`
            },

            {
                name: 'Authenticator',
                description: `Authenticator is an android application that can be used to generate TOTP for two-factor authentication (2FA).
                It is implemented using the RFC 6238. A ad-free, non-tracking, and open-source application to secure your accounts.`,
                url: `https://github.com/chinnambhrt/authenticator`
            }

        ]

    }

};


export default Content;