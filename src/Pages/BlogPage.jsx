import Blog6 from "../Components/Blog/Blog6";
import { Helmet } from "react-helmet-async";
import BreadCumb from "../Components/Common/BreadCumb";
import Cta1 from "../Components/Cta/Cta1";
// import MarqueeText from "../Components/MarqueeText/MarqueeText";

const BlogPage = () => {
    return (
         <>
              <Helmet>
               <title>ERP, Software & Digital Solutions Singapore | SBros Tech Blog
        </title>
              <meta
                name="description"
                 content="Explore ERP solutions, software development, digital marketing and IT services in Singapore.
                  Get practical business technology tips and updates from SBros Tech."/>
              </Helmet>
              <link
               rel="canonical"
                 href="https://sbrostech.com.sg/blog"
               />
        <div>
            <BreadCumb Title="Blog"></BreadCumb>
            {/* <MarqueeText></MarqueeText> */}
            <Blog6></Blog6>
            {/* <Cta1></Cta1> */}
        </div>
    </>
    );
};

export default BlogPage;