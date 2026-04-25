// at the top, we import all the libraries & components (parts) that we&apos;re going to use in the page 
import { FaInstagram, FaGithub, FaLinkedin, FaFilm} from "react-icons/fa";
import MemberStatsTable from "../../components/StatsTable"; 
import DiyaPhoto from "../../assets/about-us/diya.jpg"; 
import { useEffect } from "react";

export default function Diya(){ 

    // this is a react hook that lets us perform side effects - in this case, 
    // changing the title (the name you see in the browser tab) 
    useEffect(() => {
    document.title = "Diya | UMSA";
    }, []);

    return(
        <>
        { /* coloured backgound container */ }
        <div className="bg-blue-200 p-20 w-full flex item-center justify-center rounded-lg"> 
        
        { /* this manages page content */ }
        <div className ="h-full max-w-[700px] flex flex-col">
        
        {/* header section */}
        <div className="flex flex-col items-center mb-8">
            <h1 className="text-3xl font-bold italic mb-5">hi, my name is diya!! </h1>
        </div>

        {/* stats section */}
        <div className="md:grid grid-cols-3 gap-10 item-center justify-center"> 
            {/* img component to display photo! */}
            <img 
            src={DiyaPhoto} 
            className="col-span-1 object-cover md:mb-0 mb-5 h-full rounded-2xl"
            /> 

            {/* here's where components come in - we use a pre built stats component, 
                and just fill in the props (stats). check /components/StatsTable.tsx to see how it works! */}
            <div className="col-span-2 max-w-md bg-pink-100 p-6 rounded-lg">

                <MemberStatsTable 
                stats={{
                    fullName: "diya sitikond",
                    age: 19,
                    ethnicity: "indian",
                    year: "second year",
                    degree: "software engineering",
                    typingSpeed: "100 wpm",
                    favouritePaper: "softeng281",
                    favouriteFood: "pasta",
                }}
                />
        
            </div>
        </div>

        {/* about paragraph section */}
        <div> 
            <p className="text-sm mt-10">
                hi everyone :0 i&apos;m a developer on the umsa tech team, and i&apos;m very excited to be working on the 
                website this year!! I love to crochet, travel, and watch movies (my favourite is the The Devil Wears Prada). 
                You can probably find me with an iced oat milk latte in hand :P 
            </p>
        </div>

        {/* social media section */}
        <div>
            <h1 className="text-3xl mt-10 mb-5 font-bold italic text-left">find me here!</h1>
            <div className="flex grid-cols-4 gap-4 mt-4">
                
                {/* the <a></a> tags are for creating links */}
                
                <a href="https://www.instagram.com/diya.sitikond" target="_blank" rel="noopener noreferrer">
                    <FaInstagram className="text-3xl text-pink-100 hover:text-white" />
                </a>
                <a href="https://github.com/diyasitikond-dev" target="_blank" rel="noopener noreferrer">
                    <FaGithub className="text-3xl text-pink-100 hover:text-white" />
                </a>
                <a href="https://www.linkedin.com/in/diya-s-051b762ab" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin className="text-3xl text-pink-100 hover:text-white" />
                </a>
            </div>

        </div>



        </div>
        </div>
        </>
)}
    

