import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import '../styles/BlogPost.css';
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowLeft, 
  ArrowRight, 
  Share2, 
  Bookmark,
  Tag,
  Eye,
  Heart,
  MessageCircle,
  Facebook,
  Twitter,
  Linkedin
} from 'lucide-react';

const BlogPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Extended blog posts data with full content (2025 modern approach)
  const blogPosts = [
    {
      id: 1,
      title: "Best Time to Visit Serengeti for the Great Migration",
      excerpt: "Learn about the optimal timing to witness one of nature's greatest spectacles - the Great Migration.",
      category: "Safari Tips",
      author: "John Mwalimu",
      authorBio: "Senior Safari Guide with 15+ years of experience in Serengeti ecosystem",
      authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      date: "October 15, 2025",
      readTime: "8 min read",
      views: "2,847",
      likes: "156",
      comments: "23",
      image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      tags: ["Migration", "Serengeti", "Safari Planning", "Wildlife", "Tanzania"],
      content: `
        <p>The Great Migration is one of the most incredible natural spectacles on Earth, and timing your visit to the Serengeti can make the difference between witnessing this phenomenon and missing it entirely. As someone who has guided countless visitors through this magical experience over the past 15 years, I'm here to share the insider knowledge that will help you plan your perfect safari.</p>

        <h2>Understanding the Migration Pattern</h2>
        
        <p>The Great Migration is a year-round movement of over 1.5 million wildebeest, accompanied by hundreds of thousands of zebras and gazelles. This isn't a random wandering – it's a precisely timed journey following the rains and fresh grazing.</p>

        <blockquote>
          "The migration doesn't follow a calendar – it follows the rain. Understanding this is key to successful safari planning." - Dr. Simon Mduma, Serengeti Research Institute
        </blockquote>

        <h3>January - March: Calving Season in the South</h3>
        
        <p>During these months, the herds are concentrated in the southern Serengeti and Ngorongoro Conservation Area. This is calving season, when approximately 400,000 wildebeest calves are born in just a few weeks. The predator action during this time is intense, as lions, leopards, cheetahs, and hyenas take advantage of the vulnerable newborns.</p>

        <ul>
          <li><strong>Best locations:</strong> Ndutu area, southern Serengeti plains</li>
          <li><strong>Highlights:</strong> Newborn calves, intense predator activity, excellent photography opportunities</li>
          <li><strong>Weather:</strong> Short rains, lush green landscapes</li>
        </ul>

        <h3>April - May: The Long Rains</h3>
        
        <p>This period sees heavy rains across the Serengeti. While some operators avoid this season, experienced safari-goers know this can offer unique opportunities. The landscape is at its most beautiful, with wildflowers blooming across the plains.</p>

        <h3>June - July: The Great River Crossing</h3>
        
        <p>Perhaps the most famous phase of the migration, this is when the herds attempt to cross the crocodile-infested Mara River. The drama is unparalleled as thousands of animals brave the treacherous waters while massive crocodiles wait below.</p>

        <div class="tip-box">
          <h4>Pro Tip</h4>
          <p>River crossings are unpredictable. The herds might cross multiple times in different locations, or wait for days before attempting. Patience and flexibility in your itinerary are essential.</p>
        </div>

        <h3>August - October: Northern Serengeti</h3>
        
        <p>The herds spread across the northern Serengeti and Kenya's Masai Mara. This is peak season for many visitors, offering excellent game viewing in both countries.</p>

        <h3>November - December: Return Journey</h3>
        
        <p>The herds begin their journey back south, following the short rains. This is often overlooked but can provide excellent value and fewer crowds.</p>

        <h2>Factors Beyond the Calendar</h2>
        
        <p>While these patterns are generally reliable, climate change and varying rainfall patterns mean the migration can be unpredictable. Here's what I recommend:</p>

        <ol>
          <li><strong>Stay flexible:</strong> Book with operators who offer flexible itineraries</li>
          <li><strong>Follow the updates:</strong> Use recent safari reports and social media updates</li>
          <li><strong>Consider longer stays:</strong> 7-10 days gives you better odds of witnessing key events</li>
          <li><strong>Book early:</strong> The best camps and guides book out months in advance</li>
        </ol>

        <h2>My Personal Recommendations</h2>
        
        <p>Having guided families, photographers, and wildlife enthusiasts for over a decade, here are my top recommendations based on different interests:</p>

        <h3>For Photographers</h3>
        <p><strong>Best time:</strong> February-March (calving season) or June-August (river crossings)<br>
        <strong>Why:</strong> Dramatic action, excellent lighting, emotional storytelling opportunities</p>

        <h3>For Families</h3>
        <p><strong>Best time:</strong> December-March or June-August<br>
        <strong>Why:</strong> Predictable wildlife, comfortable weather, easier logistics</p>

        <h3>For Budget-Conscious Travelers</h3>
        <p><strong>Best time:</strong> April-May or November<br>
        <strong>Why:</strong> Lower prices, fewer crowds, still excellent wildlife viewing</p>

        <h2>What to Expect During Your Visit</h2>
        
        <p>Regardless of when you visit, the Serengeti delivers incredible experiences. Here's what you can expect:</p>

        <ul>
          <li>Early morning game drives when animals are most active</li>
          <li>Sunset drives with stunning photographic opportunities</li>
          <li>Cultural visits to local Maasai communities</li>
          <li>Professional guides with intimate knowledge of animal behavior</li>
          <li>Luxury tented camps in prime wildlife locations</li>
        </ul>

        <h2>Planning Your Safari</h2>
        
        <p>The key to a successful Serengeti safari is working with experienced local operators who understand the migration patterns intimately. At SafariVista Adventures, we've been tracking the herds for years and adjust our itineraries based on real-time conditions.</p>

        <blockquote>
          "A great safari isn't just about being in the right place at the right time – it's about having the right guide who can read the landscape and animal behavior." - Personal experience from 15 years in the field
        </blockquote>

        <p>Remember, the Serengeti is not just about the migration. Even when the herds are elsewhere, this UNESCO World Heritage site offers incredible wildlife diversity, stunning landscapes, and cultural experiences that justify the journey.</p>

        <h2>Ready to Experience the Magic?</h2>
        
        <p>The Great Migration is more than just a wildlife spectacle – it's a profound connection with the natural world that will change your perspective forever. Whether you're drawn by the drama of river crossings, the tenderness of calving season, or simply the vast beauty of the Serengeti plains, there's a perfect time for your visit.</p>

        <p>Contact our team of migration experts to start planning your once-in-a-lifetime adventure. We'll help you time your visit perfectly and ensure you experience the Serengeti at its most magnificent.</p>
      `
    },
    {
      id: 2,
      title: "Training for Your Kilimanjaro Climb: A Complete Guide",
      excerpt: "Preparing for Africa's highest peak requires proper training and preparation. Our detailed guide covers fitness routines, gear recommendations, and mental preparation strategies.",
      category: "Kilimanjaro",
      author: "David Kiprotich",
      authorBio: "Professional Mountain Guide & Kilimanjaro Expert with 200+ successful summits",
      authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      date: "October 12, 2025",
      readTime: "12 min read",
      views: "1,923",
      likes: "127",
      comments: "45",
      image: "https://images.unsplash.com/photo-1650668302197-7f556c34cb91?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      tags: ["Kilimanjaro", "Training", "Fitness", "Mountain Climbing", "Preparation"],
      content: `
        <p>Climbing Mount Kilimanjaro is a dream for many, but success depends heavily on proper preparation. Having guided over 200 successful summits, I've seen firsthand what separates those who reach Uhuru Peak from those who turn back. This comprehensive guide will give you the roadmap to summit success.</p>

        <h2>Understanding the Challenge</h2>
        
        <p>At 5,895 meters (19,341 feet), Kilimanjaro is not technically difficult, but it presents unique challenges:</p>

        <ul>
          <li><strong>Altitude:</strong> The biggest challenge for most climbers</li>
          <li><strong>Duration:</strong> 5-9 days of continuous trekking</li>
          <li><strong>Weather:</strong> From tropical heat to arctic conditions</li>
          <li><strong>Mental endurance:</strong> Pushing through when your body says stop</li>
        </ul>

        <h2>Physical Training Program</h2>
        
        <p>Start your training at least 3-4 months before your climb. Here's my proven training protocol:</p>

        <h3>Cardiovascular Base Building (Months 1-2)</h3>
        
        <p>Focus on building your aerobic base with low-intensity, long-duration activities:</p>

        <ul>
          <li><strong>Hiking:</strong> 2-3 times per week, gradually increasing distance</li>
          <li><strong>Walking/Running:</strong> 30-45 minutes, 3-4 times per week</li>
          <li><strong>Cycling:</strong> 45-60 minutes, 2 times per week</li>
          <li><strong>Swimming:</strong> 30-45 minutes, 1-2 times per week</li>
        </ul>

        <h3>Strength and Endurance (Months 2-3)</h3>
        
        <p>Add strength training focusing on legs, core, and carrying capacity:</p>

        <ul>
          <li><strong>Squats and lunges:</strong> 3 sets of 15-20 reps</li>
          <li><strong>Step-ups:</strong> 3 sets of 12-15 per leg</li>
          <li><strong>Calf raises:</strong> 3 sets of 20-25 reps</li>
          <li><strong>Core work:</strong> Planks, mountain climbers, Russian twists</li>
          <li><strong>Weighted pack hiking:</strong> Start with 10-15 lbs, increase gradually</li>
        </ul>

        <div class="tip-box">
          <h4>Training Tip</h4>
          <p>Train with the exact boots and pack you'll use on Kilimanjaro. This prevents blisters and ensures comfort during the climb.</p>
        </div>

        <h3>Peak Training (Month 3-4)</h3>
        
        <p>Intensify your training with longer hikes and altitude simulation:</p>

        <ul>
          <li><strong>Long hikes:</strong> 6-8 hours with full pack weight</li>
          <li><strong>Back-to-back hiking days:</strong> Simulate multi-day fatigue</li>
          <li><strong>Stair climbing:</strong> 45-60 minutes with weighted pack</li>
          <li><strong>Mental training:</strong> Practice positive visualization</li>
        </ul>

        <h2>Gear Essentials</h2>
        
        <p>Proper gear can make or break your climb. Here's what I recommend after years of experience:</p>

        <h3>Clothing System</h3>
        
        <p><strong>Base Layer:</strong></p>
        <ul>
          <li>Merino wool or synthetic moisture-wicking shirts (2-3)</li>
          <li>Moisture-wicking underwear (3-4 pairs)</li>
          <li>Warm sleeping clothes</li>
        </ul>

        <p><strong>Insulation Layer:</strong></p>
        <ul>
          <li>Fleece jacket or down vest</li>
          <li>Insulated pants</li>
          <li>Warm hat and gloves</li>
        </ul>

        <p><strong>Shell Layer:</strong></p>
        <ul>
          <li>Waterproof, breathable jacket</li>
          <li>Waterproof pants</li>
          <li>Rain poncho (backup)</li>
        </ul>

        <h3>Footwear</h3>
        
        <ul>
          <li><strong>Hiking boots:</strong> Waterproof, broken in, ankle support</li>
          <li><strong>Camp shoes:</strong> Lightweight sandals or slippers</li>
          <li><strong>Socks:</strong> Merino wool hiking socks (4-5 pairs)</li>
          <li><strong>Gaiters:</strong> Keep rocks and debris out</li>
        </ul>

        <h3>Essential Equipment</h3>
        
        <ul>
          <li><strong>Sleeping bag:</strong> Rated to -10°C/14°F minimum</li>
          <li><strong>Daypack:</strong> 30-40L for daily essentials</li>
          <li><strong>Trekking poles:</strong> Reduce knee strain significantly</li>
          <li><strong>Headlamp:</strong> Plus extra batteries</li>
          <li><strong>Water bottles:</strong> 3L total capacity</li>
          <li><strong>Water purification:</strong> Tablets or UV sterilizer</li>
        </ul>

        <h2>Altitude Acclimatization</h2>
        
        <p>This is where many climbers fail. Understanding and respecting altitude is crucial:</p>

        <h3>How Altitude Affects You</h3>
        
        <ul>
          <li><strong>8,000-10,000 ft:</strong> Mild headaches, slight fatigue</li>
          <li><strong>10,000-14,000 ft:</strong> Increased symptoms, sleep disturbances</li>
          <li><strong>14,000+ ft:</strong> Severe symptoms possible, critical acclimatization zone</li>
        </ul>

        <h3>Acclimatization Strategies</h3>
        
        <ol>
          <li><strong>Choose longer routes:</strong> 7-8 days minimum for better acclimatization</li>
          <li><strong>Climb high, sleep low:</strong> Day hikes to higher elevations</li>
          <li><strong>Stay hydrated:</strong> 3-4 liters of water daily</li>
          <li><strong>Avoid alcohol:</strong> Worsens altitude effects</li>
          <li><strong>Listen to your body:</strong> Know when to descend</li>
        </ol>

        <blockquote>
          "Pole pole (slowly, slowly) isn't just a saying – it's the key to summit success. I've seen strong athletes fail because they couldn't slow down." - Personal experience from 200+ summits
        </blockquote>

        <h2>Mental Preparation</h2>
        
        <p>Kilimanjaro is as much a mental challenge as a physical one. Here's how to prepare your mind:</p>

        <h3>Visualization Techniques</h3>
        
        <ul>
          <li>Picture yourself on summit day, step by step</li>
          <li>Visualize overcoming difficult moments</li>
          <li>Imagine the sunrise from Uhuru Peak</li>
          <li>Practice positive self-talk during training</li>
        </ul>

        <h3>Managing Expectations</h3>
        
        <ul>
          <li><strong>Expect discomfort:</strong> It's normal and temporary</li>
          <li><strong>Focus on process:</strong> One step, one breath at a time</li>
          <li><strong>Embrace the journey:</strong> The summit is just the bonus</li>
          <li><strong>Trust your guide:</strong> We know when to push and when to rest</li>
        </ul>

        <h2>Nutrition and Hydration</h2>
        
        <p>Proper fueling is critical for summit success:</p>

        <h3>Pre-Climb Nutrition</h3>
        
        <ul>
          <li>Increase carbohydrate intake 3 days before</li>
          <li>Avoid trying new foods</li>
          <li>Stay well-hydrated</li>
          <li>Consider altitude sickness medication (consult doctor)</li>
        </ul>

        <h3>On-Mountain Nutrition</h3>
        
        <ul>
          <li><strong>Breakfast:</strong> Porridge, eggs, fruit, coffee/tea</li>
          <li><strong>Trail snacks:</strong> Nuts, dried fruit, energy bars</li>
          <li><strong>Lunch:</strong> Carb-heavy meals for sustained energy</li>
          <li><strong>Dinner:</strong> Warm, nutritious meals for recovery</li>
          <li><strong>Hydration:</strong> 3-4 liters daily, electrolyte replacement</li>
        </ul>

        <h2>Route Selection</h2>
        
        <p>Choose your route based on your fitness level and goals:</p>

        <h3>Marangu Route (5-6 days)</h3>
        <p><strong>Best for:</strong> First-time climbers, those wanting hut accommodation<br>
        <strong>Success rate:</strong> 65-70%</p>

        <h3>Machame Route (6-7 days)</h3>
        <p><strong>Best for:</strong> Scenic beauty, better acclimatization<br>
        <strong>Success rate:</strong> 80-85%</p>

        <h3>Lemosho Route (7-8 days)</h3>
        <p><strong>Best for:</strong> Highest success rates, fewer crowds<br>
        <strong>Success rate:</strong> 85-90%</p>

        <h2>Final Preparation Checklist</h2>
        
        <p>Two weeks before departure:</p>

        <ul>
          <li>Complete final training hike with full gear</li>
          <li>Organize and test all equipment</li>
          <li>Confirm travel insurance covers altitude up to 6,000m</li>
          <li>Get required vaccinations</li>
          <li>Break in any new gear completely</li>
          <li>Prepare mentally for the challenge ahead</li>
        </ul>

        <h2>Summit Day Success</h2>
        
        <p>Summit day typically starts around midnight. Here's what to expect:</p>

        <ul>
          <li><strong>Start time:</strong> Midnight to 2 AM</li>
          <li><strong>Duration:</strong> 6-8 hours to summit, 4-6 hours descent</li>
          <li><strong>Temperature:</strong> -10°C to -20°C (14°F to -4°F)</li>
          <li><strong>Mental challenge:</strong> The hardest part of the entire climb</li>
        </ul>

        <div class="tip-box">
          <h4>Summit Day Tip</h4>
          <p>Bring extra batteries for your headlamp and keep them warm in your sleeping bag. Cold batteries die quickly at altitude.</p>
        </div>

        <h2>After the Summit</h2>
        
        <p>Reaching Uhuru Peak is incredible, but remember:</p>

        <ul>
          <li>The descent is when most injuries occur</li>
          <li>Stay focused and use trekking poles</li>
          <li>Celebrate, but save energy for the journey down</li>
          <li>Most of your descent happens on summit day</li>
        </ul>

        <h2>Ready for Your Kilimanjaro Adventure?</h2>
        
        <p>Climbing Kilimanjaro is more than reaching a summit – it's a transformative journey that will test your limits and reward you with experiences that last a lifetime. With proper preparation, the right mindset, and experienced guides, you'll join the exclusive group of people who have stood on the Roof of Africa.</p>

        <p>Our team at SafariVista Adventures has guided hundreds of successful summits. We provide comprehensive support, experienced guides, and flexible itineraries to maximize your chances of success. Contact us to start planning your Kilimanjaro adventure – the mountain is calling!</p>
      `
    },
    {
      id: 3,
      title: "Understanding Maasai Culture: A Respectful Approach",
      excerpt: "Dive deep into the rich traditions and customs of the Maasai people. Learn how to engage respectfully with local communities.",
      category: "Culture",
      author: "Sarah Mollel",
      authorBio: "Cultural Guide & Maasai Community Liaison specializing in authentic cultural experiences",
      authorImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      date: "October 8, 2025",
      readTime: "6 min read",
      views: "1,456",
      likes: "89",
      comments: "17",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      tags: ["Maasai", "Culture", "Traditions", "Community", "Respect"],
      content: `
        <p>The Maasai people are one of Africa's most iconic and well-recognized ethnic groups, yet their culture is often misunderstood or oversimplified by visitors. As someone who has worked closely with Maasai communities for over a decade, I want to share insights that will help you engage respectfully and meaningfully with this remarkable culture.</p>

        <h2>Who Are the Maasai?</h2>
        
        <p>The Maasai are a Nilotic ethnic group inhabiting northern, central, and southern Kenya and northern Tanzania. With a population of nearly one million people, they have managed to maintain their distinctive culture and traditional way of life despite the pressures of modernization.</p>

        <blockquote>
          "We are not museum pieces. We are a living culture that continues to evolve while honoring our ancestors." - Elder Joseph Ole Sankale, Ngorongoro Conservation Area
        </blockquote>

        <h2>Core Cultural Values</h2>
        
        <p>Understanding Maasai values is essential for respectful interaction:</p>

        <h3>Ubuntu - "I am because we are"</h3>
        <p>The Maasai worldview emphasizes community over individualism. Decisions are made collectively, and the welfare of the community always comes before personal interests.</p>

        <h3>Respect for Elders</h3>
        <p>Age brings wisdom and respect in Maasai society. Elders are consulted on important matters and their knowledge is deeply valued.</p>

        <h3>Connection to Nature</h3>
        <p>The Maasai see themselves as stewards of the land, living in harmony with wildlife and natural resources. This philosophy has made them effective conservation partners.</p>

        <h3>Warrior Tradition</h3>
        <p>While the traditional warrior role has evolved, the values of courage, strength, and protection of the community remain central to Maasai identity.</p>

        <h2>Traditional Lifestyle</h2>
        
        <h3>Pastoralism</h3>
        <p>Cattle are central to Maasai life, representing wealth, status, and sustenance. The saying "Meaa iyiook enkishon, enkatitu" (God gave us all the cattle on earth) reflects this deep connection.</p>

        <ul>
          <li><strong>Cattle:</strong> Source of milk, meat, and blood (mixed with milk for nutrition)</li>
          <li><strong>Goats and sheep:</strong> More easily managed and often used for trade</li>
          <li><strong>Seasonal movement:</strong> Following pasture and water sources</li>
        </ul>

        <h3>Traditional Diet</h3>
        <p>The traditional Maasai diet consists primarily of:</p>
        <ul>
          <li>Cow's milk (fresh and sour)</li>
          <li>Meat (especially during ceremonies)</li>
          <li>Cow's blood (rich in iron and protein)</li>
          <li>Honey (when available)</li>
        </ul>

        <p>Modern Maasai have incorporated maize, rice, and vegetables into their diet while maintaining traditional elements.</p>

        <h2>Social Structure and Age Sets</h2>
        
        <p>Maasai society is organized around age sets that determine roles and responsibilities:</p>

        <h3>Childhood (Layok)</h3>
        <p>Children help with herding and learn traditional skills through observation and participation.</p>

        <h3>Junior Warriors (Il-murran)</h3>
        <p>Young men (traditionally 15-30 years) who undergo initiation and are responsible for protecting the community and cattle.</p>

        <h3>Senior Warriors</h3>
        <p>Experienced warriors who take on leadership roles in raids and community protection.</p>

        <h3>Junior Elders</h3>
        <p>Men who marry and start families, focusing on building herds and raising children.</p>

        <h3>Senior Elders</h3>
        <p>The ultimate authority in Maasai society, making important decisions and resolving disputes.</p>

        <h2>Women in Maasai Society</h2>
        
        <p>Maasai women play crucial roles that are often underappreciated by outsiders:</p>

        <ul>
          <li><strong>Homemakers:</strong> Responsible for building and maintaining the home (inkajijik)</li>
          <li><strong>Economic contributors:</strong> Manage milk production and small livestock</li>
          <li><strong>Cultural preservers:</strong> Pass down traditions, songs, and stories</li>
          <li><strong>Beadwork artists:</strong> Create the intricate jewelry that characterizes Maasai culture</li>
        </ul>

        <h3>Changing Roles</h3>
        <p>Modern Maasai women are increasingly pursuing education and non-traditional careers while maintaining their cultural identity. Many are becoming teachers, nurses, and business owners.</p>

        <h2>Ceremonies and Rituals</h2>
        
        <h3>Coming of Age Ceremonies</h3>
        <p><strong>Male Circumcision:</strong> Marks the transition from boyhood to warrior status. The ceremony involves not just the physical act but extensive preparation and celebration.</p>

        <p><strong>Female Circumcision:</strong> While traditionally practiced, this is increasingly being replaced with alternative rites of passage that maintain cultural significance without harmful practices.</p>

        <h3>Eunoto Ceremony</h3>
        <p>The graduation of warriors to elderhood, involving the shaving of the warriors' long hair and elaborate celebrations.</p>

        <h3>Wedding Ceremonies</h3>
        <p>Maasai weddings involve extensive negotiations between families, bride price (cattle), and multi-day celebrations.</p>

        <h2>Art and Adornment</h2>
        
        <h3>Beadwork</h3>
        <p>Maasai beadwork is not just decorative – it's a form of communication. Colors and patterns convey information about:</p>
        <ul>
          <li>Age and social status</li>
          <li>Marital status</li>
          <li>Regional identity</li>
          <li>Personal achievements</li>
        </ul>

        <h3>Color Meanings</h3>
        <ul>
          <li><strong>Red:</strong> Strength, unity, and the blood of the cow</li>
          <li><strong>Blue:</strong> Energy and the sky that provides water</li>
          <li><strong>Green:</strong> Health and the land that feeds the cattle</li>
          <li><strong>Orange:</strong> Hospitality, warmth, and friendship</li>
          <li><strong>White:</strong> Peace, purity, and the milk of the cow</li>
          <li><strong>Black:</strong> The people and the struggles they face</li>
        </ul>

        <h3>Traditional Dress</h3>
        <p>The distinctive red cloth (shuka) worn by Maasai has practical and cultural significance. It provides protection from the elements and identifies the wearer as Maasai.</p>

        <h2>Language and Communication</h2>
        
        <p>Maa is the language of the Maasai, belonging to the Nilotic language family. Key phrases for respectful interaction:</p>

        <ul>
          <li><strong>Supa</strong> - Hello (to one person)</li>
          <li><strong>Supai</strong> - Hello (to multiple people)</li>
          <li><strong>Ashe oleng</strong> - Thank you very much</li>
          <li><strong>Karibuni</strong> - You are welcome (Swahili commonly used)</li>
          <li><strong>Meninyo nanu</strong> - How are you?</li>
        </ul>

        <h2>Modern Challenges and Adaptations</h2>
        
        <h3>Land Rights</h3>
        <p>Many Maasai face challenges related to land rights and access to traditional grazing areas, particularly with the expansion of national parks and private conservancies.</p>

        <h3>Education</h3>
        <p>There's an ongoing balance between maintaining traditional knowledge and embracing formal education. Many Maasai now see education as essential for navigating the modern world while preserving their culture.</p>

        <h3>Conservation Partnership</h3>
        <p>Maasai communities have become key partners in wildlife conservation, with many working as guides, conservationists, and in eco-tourism ventures.</p>

        <h2>How to Engage Respectfully</h2>
        
        <h3>Before Visiting</h3>
        <ul>
          <li>Work with legitimate community-based tourism projects</li>
          <li>Understand that you're visiting a living community, not a tourist attraction</li>
          <li>Learn about current challenges facing the community</li>
          <li>Bring appropriate gifts (school supplies, medical supplies, not candy or money)</li>
        </ul>

        <h3>During Your Visit</h3>
        <ul>
          <li><strong>Ask permission</strong> before taking photographs</li>
          <li><strong>Dress modestly</strong> out of respect for local customs</li>
          <li><strong>Listen more than you speak</strong> and ask thoughtful questions</li>
          <li><strong>Participate respectfully</strong> when invited to join activities</li>
          <li><strong>Support local artisans</strong> by purchasing authentic crafts</li>
        </ul>

        <h3>Photography Ethics</h3>
        <ul>
          <li>Always ask permission before photographing people</li>
          <li>Understand that some ceremonies may be private</li>
          <li>Don't photograph people as if they're exhibits</li>
          <li>Consider sharing photos with the community afterward</li>
        </ul>

        <div class="tip-box">
          <h4>Cultural Tip</h4>
          <p>When greeting Maasai elders, it's customary to bow your head slightly as a sign of respect. Young people are expected to greet elders first.</p>
        </div>

        <h2>Supporting Maasai Communities</h2>
        
        <h3>Responsible Tourism</h3>
        <p>Choose tour operators that:</p>
        <ul>
          <li>Work directly with Maasai communities</li>
          <li>Ensure fair distribution of tourism income</li>
          <li>Support community development projects</li>
          <li>Respect cultural boundaries and sacred sites</li>
        </ul>

        <h3>Community Projects</h3>
        <p>Many Maasai communities have established:</p>
        <ul>
          <li>Schools and education programs</li>
          <li>Healthcare clinics</li>
          <li>Women's cooperatives</li>
          <li>Conservation initiatives</li>
          <li>Cultural centers</li>
        </ul>

        <h2>Myths vs. Reality</h2>
        
        <h3>Myth: Maasai live exactly as they did hundreds of years ago</h3>
        <p><strong>Reality:</strong> Maasai culture is dynamic and has adapted to modern realities while maintaining core values and traditions.</p>

        <h3>Myth: All Maasai are poor and need charity</h3>
        <p><strong>Reality:</strong> Many Maasai are educated professionals, successful business owners, and conservation leaders.</p>

        <h3>Myth: Maasai are just a tourist attraction</h3>
        <p><strong>Reality:</strong> The Maasai are a contemporary people with modern aspirations who happen to maintain strong cultural traditions.</p>

        <h2>The Future of Maasai Culture</h2>
        
        <p>The Maasai face the same challenges as indigenous peoples worldwide: maintaining cultural identity while adapting to globalization. However, they've shown remarkable resilience and innovation in:</p>

        <ul>
          <li>Integrating traditional ecological knowledge with modern conservation</li>
          <li>Developing cultural tourism that benefits communities</li>
          <li>Educating children in both traditional and modern knowledge systems</li>
          <li>Advocating for land rights and cultural preservation</li>
        </ul>

        <h2>Final Thoughts</h2>
        
        <p>Engaging with Maasai culture is a privilege that comes with responsibilities. When done respectfully, these interactions can be transformative for both visitors and community members. The key is to approach with humility, genuine curiosity, and a commitment to learning rather than just observing.</p>

        <blockquote>
          "When visitors come with open hearts and minds, they become part of our extended family. Cultural exchange enriches all of us." - Mama Nasirian, Women's Group Leader
        </blockquote>

        <p>Remember that every Maasai community is unique, and individuals within the community have their own perspectives and experiences. The goal is not to romanticize or oversimplify, but to appreciate the complexity and richness of a culture that has much to teach the modern world about community, sustainability, and resilience.</p>

        <p>At SafariVista Adventures, we work closely with Maasai communities to ensure that cultural visits are authentic, respectful, and beneficial to all involved. Our partnerships are based on mutual respect and long-term relationships that support community development while sharing this remarkable culture with the world.</p>
      `
    }
  ];

  const currentPost = blogPosts.find(post => post.id === parseInt(id));
  
  if (!currentPost) {
    return (
      <div className="min-h-screen bg-navy pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-playfair font-bold text-ivory mb-4">Post Not Found</h1>
          <p className="text-ivory/80 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link 
            to="/blog" 
            className="px-6 py-3 bg-gold text-navy rounded-full font-semibold hover:bg-yellow-400 transition-colors"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  // Get related posts (same category, different ID)
  const relatedPosts = blogPosts
    .filter(post => post.category === currentPost.category && post.id !== currentPost.id)
    .slice(0, 2);

  // Navigation (previous/next posts)
  const currentIndex = blogPosts.findIndex(post => post.id === parseInt(id));
  const previousPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  const handleShare = (platform) => {
    const url = window.location.href;
    const title = currentPost.title;
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    };
    
    window.open(shareUrls[platform], '_blank', 'width=600,height=400');
  };

  return (
    <div className="min-h-screen bg-navy pt-20">
      {/* Back Navigation */}
      <div className="bg-slate-900/50">
        <div className="container-custom py-4">
          <button
            onClick={() => navigate('/blog')}
            className="flex items-center space-x-2 text-ivory/70 hover:text-gold transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Blog</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-[50vh] overflow-hidden">
        <img
          src={currentPost.image}
          alt={currentPost.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/70"></div>
        
        {/* Hero Content */}
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom pb-16">
            <div className="max-w-4xl">
              {/* Category Badge */}
              <div className="mb-4">
                <span className="px-4 py-2 bg-gold text-navy text-sm font-semibold rounded-full">
                  {currentPost.category}
                </span>
              </div>
              
              {/* Title */}
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-playfair font-bold text-ivory mb-6 leading-tight">
                {currentPost.title}
              </h1>
              
              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 text-ivory/80">
                <div className="flex items-center space-x-2">
                  <Calendar size={18} />
                  <span>{currentPost.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock size={18} />
                  <span>{currentPost.readTime}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Eye size={18} />
                  <span>{currentPost.views} views</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* Article Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12 pb-8 border-b border-slate-700">
              {/* Author Info */}
              <div className="flex items-center space-x-4 mb-6 lg:mb-0">
                <img
                  src={currentPost.authorImage}
                  alt={currentPost.author}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-ivory font-semibold text-lg">{currentPost.author}</h3>
                  <p className="text-ivory/70 text-sm">{currentPost.authorBio}</p>
                </div>
              </div>
              
              {/* Engagement & Share */}
              <div className="flex items-center space-x-6">
                {/* Engagement Stats */}
                <div className="flex items-center space-x-4 text-ivory/70">
                  <div className="flex items-center space-x-1">
                    <Heart size={18} />
                    <span>{currentPost.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle size={18} />
                    <span>{currentPost.comments}</span>
                  </div>
                </div>
                
                {/* Share Buttons */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleShare('facebook')}
                    className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full transition-colors"
                    aria-label="Share on Facebook"
                  >
                    <Facebook size={16} />
                  </button>
                  <button
                    onClick={() => handleShare('twitter')}
                    className="p-2 bg-sky-500 hover:bg-sky-400 text-white rounded-full transition-colors"
                    aria-label="Share on Twitter"
                  >
                    <Twitter size={16} />
                  </button>
                  <button
                    onClick={() => handleShare('linkedin')}
                    className="p-2 bg-blue-700 hover:bg-blue-600 text-white rounded-full transition-colors"
                    aria-label="Share on LinkedIn"
                  >
                    <Linkedin size={16} />
                  </button>
                  <button className="p-2 bg-slate-700 hover:bg-slate-600 text-ivory rounded-full transition-colors">
                    <Bookmark size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="mb-8">
              <div className="flex flex-wrap gap-2">
                {currentPost.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="flex items-center space-x-1 px-3 py-1 bg-slate-800 text-ivory/80 text-sm rounded-full hover:bg-slate-700 transition-colors"
                  >
                    <Tag size={12} />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Article Content */}
            <div 
              className="prose prose-lg prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: currentPost.content }}
              style={{
                color: 'rgba(254, 252, 232, 0.9)',
                lineHeight: '1.8'
              }}
            />
          </div>
        </div>
      </section>

      {/* Post Navigation */}
      {(previousPost || nextPost) && (
        <section className="py-12 bg-slate-900/50">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Previous Post */}
                {previousPost && (
                  <Link
                    to={`/blog/${previousPost.id}`}
                    className="group flex items-center space-x-4 p-6 bg-slate-800/50 rounded-xl hover:bg-slate-800 transition-all duration-300"
                  >
                    <ArrowLeft className="text-gold group-hover:text-ivory transition-colors flex-shrink-0" size={24} />
                    <div>
                      <p className="text-ivory/70 text-sm mb-1">Previous Post</p>
                      <h3 className="text-ivory group-hover:text-gold transition-colors font-semibold line-clamp-2">
                        {previousPost.title}
                      </h3>
                    </div>
                  </Link>
                )}
                
                {/* Next Post */}
                {nextPost && (
                  <Link
                    to={`/blog/${nextPost.id}`}
                    className="group flex items-center space-x-4 p-6 bg-slate-800/50 rounded-xl hover:bg-slate-800 transition-all duration-300 md:justify-end text-right"
                  >
                    <div>
                      <p className="text-ivory/70 text-sm mb-1">Next Post</p>
                      <h3 className="text-ivory group-hover:text-gold transition-colors font-semibold line-clamp-2">
                        {nextPost.title}
                      </h3>
                    </div>
                    <ArrowRight className="text-gold group-hover:text-ivory transition-colors flex-shrink-0" size={24} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-playfair font-bold text-ivory mb-8">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.id}`}
                    className="group bg-slate-800/50 rounded-xl overflow-hidden hover:bg-slate-800 transition-all duration-300"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="p-6">
                      <span className="px-3 py-1 bg-gold text-navy text-sm font-semibold rounded-full">
                        {post.category}
                      </span>
                      <h3 className="text-xl font-playfair font-semibold text-ivory mt-4 mb-2 group-hover:text-gold transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-ivory/80 text-sm line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between mt-4 text-sm text-ivory/70">
                        <span>{post.readTime}</span>
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-slate-900/50">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-ivory mb-6">
            Ready for Your Own Adventure?
          </h2>
          <p className="text-xl text-ivory/80 mb-8 max-w-2xl mx-auto">
            Let our expert guides help you create unforgettable memories in Tanzania's most incredible destinations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/tours"
              className="px-8 py-4 bg-gold text-navy rounded-full font-bold text-lg hover:scale-105 hover:bg-yellow-400 transition-all duration-300"
            >
              🦁 Explore Our Tours
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 border-2 border-gold text-gold rounded-full font-bold text-lg hover:bg-gold hover:text-navy transition-all duration-300"
            >
              Get Custom Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Preparation Section */}
      <section className="py-8 bg-gradient-to-b from-slate-900/50 to-transparent">
        <div className="container-custom">
          <div className="text-center">
            <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;