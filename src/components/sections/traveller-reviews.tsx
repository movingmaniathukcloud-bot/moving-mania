import Image from "next/image";
import { Star, MapPin } from "lucide-react";

const REVIEWS = [
  {
    name: "Priyanka Barai ",
    text: "Since 2024 me and my cousins have been planning for a group trip to Darjeeling but we never thought that it would be possible for us to go on a girls trip so far but then we saw a video of @Moving Mania they were organising a budget friendly trip to Darjeeling and so far deep down I was little bit unsecured that  ki kore possible eto ta low budget e darjeeling trip kora adeo safe hobe ki na but then when we reached NJP and met Shubhajit da and Arpita di monei hoyeni je oder ami first meet korchi ora eto ta take care koreche first day to last day just oshadharon amra puro ta trip eto ta safely and relax bhabe enjoy korechi no doubt. And then ashi lodging and fooding seta teo kono komti chilo na everything was up to the mark pahare boshe bangaliana khawar pawa just oshadharon👍🏻💯. And shob sheshe etai bolbo if anyone wants a budget friendly and safest trip please do contact Moving Mania for your upcoming trip I fully recommend them and on my next trip @Moving Mania will be my first choice. Once again thank you so much Arpita di and Shubhajit da eto darun , relaxing and safest trip koranor jonno.🥰❣️"
  },
  {
    name: "Chaina Ghosh",
   
    text: "Recently amra Darjeeling trip e gechilam with moving mania so as a student ami all time 1st e recommend korbo bcz ekhane eto kom budget e eto darun compact experience dwuyar jonno er trip including darun hotel/resort/rooms ekdom star quality with 3 time's meal they served 😋 just awesome and personally if i plan a trip again I'll always choose to be with moving mania 🥳thanks to movingmaniaaaa to give us such a beautiful experience 💖💝ling with Moving Mania, safety was our top priority. The desert camp night in Jaisalmer and palace tours were completely comfortable and looked after.",
    
  },
  {
    name: "Rikita Mondal",
    
    text: "Recently I went to Darjeeling with #MovingMania. It was my first ever solo trip and it was really very safe and secured journey for me.... where the strangers felt like homies and it was all because of Subhajit da and Arpita di....they were so helpful and friendly..there was no lack of entertainment throughout the trip..I am very lucky to join you guys and I appreciate it again and again 😊 ✨Thank you for organizing such a wonderful trip! The itinerary was well planned, the arrangements and transportations were smooth, and everything was well managed. I really enjoyed the sightseeing and the beauty of monsoon and overall experience. Your support throughout the trip made everything much easier. Would definitely recommend your service to others✨🤗",
    
  },
  {
    name: "Shekhar Patra",
   text: "recently went with them during the Monsoon Darjeeling trip ... I would strongly recommend them because they are not like the old school trip planner they enjoy with us, stay with us, they travel with us . Secondly talking about the food hospitality and hotels everything was up to the mark . Literally no complaints and for me the best trip I have ever been to ...  Thank you Team Moving mania , Arpita di and Suvojit da for making our first trip to Darjeeling a memorable one foreverA balanced trip with scenic Munnar tea estate walks and peaceful Kanyakumari sunrise. I found my lifelong travel buddies here.",
    
  },
];

export function TravellerReviews() {
  return (
    <section
      id="reviews"
      aria-label="Reviews From Our Travellers"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0A7C86] block mb-1">
            Community Love
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#014D5B]">
            Reviews From Our Travellers
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#4B6368]">
            Real people. Real journeys. Real stories.
          </p>
        </div>

        {/* 2 × 2 Grid on Desktop, Stack on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="flex flex-col sm:flex-row gap-5 rounded-[20px] bg-white p-6 sm:p-7 border border-[#E2ECEF] shadow-xs hover:shadow-md transition-all"
            >

              {/* Review Body */}
              <div className="flex flex-col flex-1 justify-between">
                <div>
                  {/* 5 Stars */}
                  <div className="flex items-center gap-1 mb-2.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="size-4 fill-[#FFC247] text-[#FFC247]"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                {/* Desktop Name & Destination Badge */}
                <div className="mt-4 pt-3 border-t border-[#F0F6F8] hidden sm:flex items-center justify-between">
                  <span className="font-bold text-sm text-[#014D5B]">
                    {review.name}
                  </span>
                
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
