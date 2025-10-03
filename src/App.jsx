import React, { useEffect } from 'react';
import './index.css';
import Carousel from "./Carousel";
//government
import gov1 from './images/government/gov1.jpg';
import gov2 from './images/government/gov2.jpg';
import gov3 from './images/government/gov3.jpg';
import gov4 from './images/government/gov4.jpg';
import gov5 from './images/government/gov5.jpg';
import gov6 from './images/government/gov6.jpg';

// Organizations
import org1 from './images/organizations/org1.jpg';
import org2 from './images/organizations/org2.jpg';
import org3 from './images/organizations/org3.jpg';
import org4 from './images/organizations/org4.jpg';
import org5 from './images/organizations/org5.jpg';

// Corporates
import corp1 from './images/corporates/corp1.jpg';
import corp2 from './images/corporates/corp2.jpg';
import corp3 from './images/corporates/corp3.jpg';
import corp4 from './images/corporates/corp4.jpg';
import corp5 from './images/corporates/corp5.jpg';
import corp6 from './images/corporates/corp6.jpg';
import corp7 from './images/corporates/corp7.jpg';
import corp8 from './images/corporates/corp8.jpg';
import corp9 from './images/corporates/corp9.jpg';

// Labor Concentrated Companies
import lab1 from './images/labor/lab1.jpg';
import lab2 from './images/labor/lab2.jpg';
import lab3 from './images/labor/lab3.jpg';
import lab4 from './images/labor/lab4.jpg';
import lab5 from './images/labor/lab5.jpg';
import lab6 from './images/labor/lab6.jpg';
import lab7 from './images/labor/lab7.jpg';
import lab8 from './images/labor/lab8.jpg';
import lab9 from './images/labor/lab9.jpg';
import lab10 from './images/labor/lab10.jpg';
import lab11 from './images/labor/lab11.jpg';
import lab12 from './images/labor/lab12.jpg';
import lab13 from './images/labor/lab13.jpg';
import lab14 from './images/labor/lab14.jpg';
import lab15 from './images/labor/lab15.jpg';
import lab16 from './images/labor/lab16.jpg';
import lab17 from './images/labor/lab17.jpg';
import lab18 from './images/labor/lab18.jpg';
import lab19 from './images/labor/lab19.jpg';

import award1 from "./images/awards/award1.jpg";
import award2 from "./images/awards/award2.jpg";
import award3 from "./images/awards/award3.jpg";
import award4 from "./images/awards/award4.jpg";

// Programs images
import programEducationImg from './images/programs/program-education.jpg';
import programHealthImg from './images/programs/program-health.jpg';
import programCommunityImg from './images/programs/program-community.jpg';

import logo from './images/logo/logo.png';






const governmentImages = [gov1, gov2, gov3, gov4, gov5, gov6];
const organizationImages = [org1, org2, org3, org4, org5];
const corporateImages = [corp1, corp2, corp3, corp4, corp5, corp6, corp7, corp8, corp9];
const laborImages = [lab1, lab2, lab3, lab4, lab5, lab6, lab7, lab8, lab9, lab10, lab11, lab12, lab13, lab14, lab15, lab16, lab17, lab18, lab19];

export default function App() {
  useEffect(() => {
    try {
      document.body.classList.remove('tribe-no-js');
      document.body.classList.add('tribe-js');
    } catch (e) {}
  }, []);

  const heroHeadingStyle = {
  fontSize: '50px',
  lineHeight: 1,
  textAlign: 'center',  // change from 'left' to 'center'
  fontFamily: 'Lato, sans-serif',
  fontWeight: 900,
  fontStyle: 'normal'
};


  return (
    <div className="app-root">
      <header className="site-header">
        <div className="container">
          <nav className="site-nav">
            <a className="brand" href="/">
  <img src={logo} alt="SmartLife Logo" className="logo" />
</a>

            <ul className="menu">
  <li><a href="#home">Home</a></li>
  <li><a href="#about">About</a></li>
  <li><a href="#projects">Projects</a></li>
  <li><a href="#jobs">Jobs</a></li>
  <li><a href="#shop">Shop</a></li>
  <li><a href="#contact">Contact</a></li>
  <li><a href="#login">Login</a></li>
  <li><a href="#signup">Signup</a></li>
</ul>
          </nav>
          {/* Add About Us title here */}
    <div className="header-title">
      <h1>ABOUT US</h1>
    </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero container">
          <div className="hero-content">
            <h3 style={heroHeadingStyle}>SmartLife is an NPO/NGO</h3>
           <p>
        Although it is slightly hard to notice, the glamour and skyscrapers of the city of Dubai owe its magnificence to a bunch of people who are often forgotten. The group of workers who work hard day in and day out under the persistent sun of the place we can no more call a desert. Clad in fluorescents and adorned by numerous beads of sweat, these people populate in large numbers. They come from almost all the South Asian and African countries looking to touch dreams that are perhaps very much out of their reach.
      </p>

      <p>
        This, ladies and gentlemen, is where we come in.
      </p>

      <p>
        SmartLife is an NPO/NGO that was envisaged a few years ago, by some key members. Despite the infancy interims of age, we are supported today by many – ranging from business school alumni, heads of many Financial/ Advertising/ FMCG/ GIS organizations, etc.
      </p>

      <p>
        Our basic aim and objective, therefore, is your average blue collar worker. His/her development and overall benefit is what we consider our priority. Whether that’s by setting them up with free English language lessons every week or by providing mentoring, even occasional trips outside the labour camps. We consider it a small and satisfying way of helping the blue collared workers take a step out of their routine and realise their true potential.
      </p>

      <p>
        Communicating the idea, and spreading the message is an essential and therefore primary goal. We’ve had full page ads/articles in local newspapers, magazines, TV stations, and been on air several times. We have also made use of social media to communicate our cause and attract sufficient support for the same.
      </p>

      <p>
        We invite organizations, and like-minded professionals to contribute in developing this idea and offering a part of their resources to help source this venture. In this regard, we plan to conduct ideation camps that will see various ideas being exchanged. The various project teams will then ensure that these ideas are tested out and inculcated into the operations of SmartLife.
      </p>

      <p>
        It is to be noted that we work in full adherence with the law of the land and are registered with the Community Development Authority of Dubai.
      </p>

      <p>
        Finally, as we sign off, we would like to remind anyone reading this that we are not just making their lives a little better, a little more comfortable, slightly more empowered. But, we are also richly rewarding ourselves as a community. This might be through a positive action, a mere handshake or just in the peace that comes from knowing that we made difference in someone’s life.
      </p>
            <a className="btn-primary" href="#programs">Our Programs</a>
          </div>

          {/* About */}
        <section id="about" className="container about-section">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">12k+</div>
              <div className="stat-label">People Helped</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">250+</div>
              <div className="stat-label">Volunteers</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">Programs</div>
            </div>
          </div>
        </section>

          <section className="container awards-overview">
  <h2 style={{ 
  textAlign: "center", 
  fontSize: "50px",   // 👈 change this number to make text bigger/smaller
  fontWeight: "bold", 
  color: "#034f9b", 
  margin: "40px 0 20px" 
}}>
  Our Awards
</h2>
  
  <div className="awards-grid">
    
    {/* Award Block 1 */}
    <div className="award-card">
      <h3>Effie Awards</h3>
       <p>Project ‘AKSHAR’ by FP7 made SmartLife a leading CSR brand.</p>
      <img src={award1} alt="Effie Awards" className="award-img" />
      <ul>
        <li>In UAE: 2nd position</li>
        <li>In Middle East: 3rd position</li>
        <li>In Middle East & Africa: 5th position</li>
        <li>In the World: 19th position</li>
      </ul>
    </div>
    
    {/* Award Block 2 */}
    <div className="award-card">
      <h3>Dubai Lynx Award</h3>
       <p> Project ‘SAPNA WALL’, promotional video done by FP7 won</p>
     <img src={award2} alt="CSR Excellence" className="award-img" />
      <ul>
        <li>2 Golds, 2 Silvers, 1 Bronze Awards</li>
        <li>Successful programs in education</li>
      </ul>
    </div>
    
    {/* Award Block 3 */}
    <div className="award-card">
      <h3>Dubai Chamber CSR Label Community Award</h3>
     <img src={award3} alt="NGO Leadership" className="award-img" />
      <ul>
        <li>Winner of Dubai Chamber CSR Label Community Award</li>
      </ul>
    </div>
    
    {/* Award Block 4 */}
    <div className="award-card">
      <h3>Dubai Quality Appreciation Award</h3>
     <img src={award4} alt="Community Impact" className="award-img" />
      <ul>
        <li>Winner of Dubai Quality Appreciation Award – 2019</li>
      </ul>
    </div>
    
  </div>
</section>

        </section>

      
        {/* Programs */}
        <section id="programs" className="container">
          <h2 style={{ 
  textAlign: "center", 
  fontSize: "50px", 
  fontWeight: "bold", 
  color: "#034f9b", 
  margin: "40px 0 20px" 
}}>
  Programs
</h2>

          <div className="cards-grid">
            <article className="card">
              <img src={programEducationImg} alt="Education program" className="card-img" />
              <div className="card-body">
                <h3 className="card-title">Community Support</h3>
                <p>Our Community Support initiatives aim to assist blue-collar workers and their families through education</p>
              </div>
            </article>
            <article className="card">
              <img src={programHealthImg} alt="Health program" className="card-img" />
              <div className="card-body">
                <h3 className="card-title">Health & Well-Being</h3>
                <p>Our Health & Well-Being initiatives focus on enhancing the physical and mental health of our blue-collar friends</p>
              </div>
            </article>
            <article className="card">
             <img src={programCommunityImg} alt="Community program" className="card-img" />
              <div className="card-body">
                <h3 className="card-title">Focused Groups</h3>
                <p>Our Focused Groups offer targeted to specific groups like Smart Buddy, Smart Elder and Smart Woman</p>
              </div>
            </article>
          </div>
        </section>

       {/* Support Organizations */}
<section id="support-organizations" className="container support-orgs-section">
  <h2 style={{ 
  textAlign: "center", 
  fontSize: "50px", 
  fontWeight: "bold", 
  color: "#034f9b", 
  margin: "40px 0 20px" 
}}>
  Support Organizations
</h2>
<Carousel title="Government Engagements" images={governmentImages} />
        <Carousel title="Organizations" images={organizationImages} />
        <Carousel title="Corporates" images={corporateImages} />
        <Carousel title="Labor Concentrated Companies" images={laborImages} />
  {/* Government Engagements */}
  
</section>

{/* Our Team */}
<section id="our-team" className="container support-orgs-section">
 <h2 style={{ 
  textAlign: "center", 
  fontSize: "50px", 
  fontWeight: "bold", 
  color: "#034f9b", 
  margin: "40px 0 20px" 
}}>
  Our Team
</h2>


  {/* Advisory */}
  <h4 className="team-heading">Advisory</h4>
  <div className="team-grid advisory">

  <div className="team-member">VENKATARAMAN (PENCILMAN)</div>
  <div className="team-member">NESAR REZA KHAN</div>
  <div className="team-member">TAREK MIKNAS</div>
 
  <div className="team-member">SANTHANAM VENKATESH</div>
  <div className="team-member">SIDDHARTH BALACHANDRAN</div>
  
</div>

  <div className="support-orgs-grid">
    {/* Add team member images/names later */}
  </div>

  {/* Board of Directors */}
  <h4 className="team-heading">Board of Directors</h4>
  <div className="support-orgs-grid">
    <section className="board-of-directors">
  <div className="team-grid">
    <div className="team-member">
      <div className="name">ADEL EDRIS MOHAMED SHARIF AL AWADHI</div>
      <div className="role">Executive Director – Advisory</div>
    </div>
    <div className="team-member">
      <div className="name">ABDULRAHMAN YAQOUB ALRAEESI</div>
      <div className="role">Executive Director – Advisory</div>
    </div>
    <div className="team-member">
      <div className="name">ARUN KUMAR KRISHNAN</div>
      <div className="role">President</div>
    </div>
    <div className="team-member">
      <div className="name">ABHIJEET OAK</div>
      <div className="role">Vice President</div>
    </div>
    <div className="team-member">
      <div className="name">MANJULA RAMAKRISHNAN N S P MANI</div>
      <div className="role">Executive Director – Corporate Communications</div>
    </div>
    <div className="team-member">
      <div className="name">YASMIN AHMED NASIR</div>
      <div className="role">Executive Director – Legal & Humanitarian Support</div>
    </div>
    <div className="team-member">
      <div className="name">REX PRAKASH EMMANUEL</div>
      <div className="role">Executive Director – Project Audit, Volunteer Management</div>
    </div>
    <div className="team-member">
      <div className="name">MAHEJABIN KAMRUDDIN BALDIWALA</div>
      <div className="role">General Secretary</div>
    </div>
    <div className="team-member">
      <div className="name">RAJAN BULCHAND</div>
      <div className="role">Treasurer</div>
    </div>
    <div className="team-member">
      <div className="name">MANJU RAHAMAN MONDAL</div>
      <div className="role">Director – Blue Collar Representation, Logistics</div>
    </div>
    <div className="team-member">
      <div className="name">SURESH KUMAR</div>
      <div className="role">Director – Welfare, IT</div>
    </div>
    <div className="team-member">
      <div className="name">SWAROOPA JOSEPHINE</div>
      <div className="role">Director – Procurement, Social Media</div>
    </div>
    <div className="team-member">
      <div className="name">STEPHEN ALLWYN MORAS</div>
      <div className="role">Director – Finance</div>
    </div>
  </div>
</section>

    {/* Add team member images/names later */}
  </div>

  {/* Founders */}
  <h4 className="team-heading">Founders</h4>
  <div className="support-orgs-grid">
    <section className="founders">
  
   <div className="team-grid founders">
  <div className="team-member">
    <div className="name">SURESH KUMAR</div>
  </div>
  <div className="team-member">
    <div className="name">SWAROOPA JOSEPHINE</div>
  </div>
  <div className="team-member">
    <div className="name">ARUN KUMAR KRISHNAN</div>
  </div>
  <div className="team-member">
    <div className="name">STEPHEN ALLWYN MORAS</div>
  </div>
  <div className="team-member">
    <div className="name">REX PRAKASH EMMANUEL</div>
  </div>
</div>
 
</section>

    {/* Add team member images/names later */}
  </div>
</section>
<section className="highlights-section container">
 <h2 style={{ 
  textAlign: "center", 
  fontSize: "50px", 
  fontWeight: "bold", 
  color: "#034f9b", 
  margin: "40px 0 20px" 
}}>
  Highlights
</h2>
  <div className="highlights-grid">
    <iframe src="https://www.youtube.com/embed/s34Ano9vXdo" title="Highlight 1" frameBorder="0" allowFullScreen></iframe>
    <iframe src="https://www.youtube.com/embed/vFKLqeMgL8s" title="Highlight 2" frameBorder="0" allowFullScreen></iframe>
    <iframe src="https://www.youtube.com/embed/AMY0RLnhgmM" title="Highlight 3" frameBorder="0" allowFullScreen></iframe>
    <iframe src="https://www.youtube.com/embed/6TKk3OM4Djc" title="Highlight 4" frameBorder="0" allowFullScreen></iframe>
    <iframe src="https://www.youtube.com/embed/sTQp2U03o0E" title="Highlight 5" frameBorder="0" allowFullScreen></iframe>
    <iframe src="https://www.youtube.com/embed/ERcmOuGsq9o" title="Highlight 6" frameBorder="0" allowFullScreen></iframe>
    <iframe className="last-video" src="https://www.youtube.com/embed/TKeDVFrlsuU" title="Highlight 7" frameBorder="0" allowFullScreen></iframe>
  </div>
</section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>© {new Date().getFullYear()} SmartLife</div>
          <nav>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

