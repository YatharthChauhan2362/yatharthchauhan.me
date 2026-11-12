/*
  Learner reviews, copied from the public reviews on yatricloud.com/reviews (Supabase table
  "reviews", is_public = true) on 2026-11-12. Only 4 and 5 star reviews; the ones that name
  Yatharth come first (named: true). Text kept as written apart from line breaks and dashes.
  Refresh by re-running the pull against the same public endpoint.
*/
export type Review = { name: string; country: string; rating: number; text: string; date: string; named: boolean };
export const reviews: Review[] = [
 {
  "name": "Nitish Pandey",
  "country": "India",
  "rating": 5,
  "text": "I recently received a 50% discount on the AWS Certified Cloud Practitioner exam, which was a great opportunity and very helpful in preparing for the certification. It was also nice connecting with Yatharth and learning more about the AWS certification journey. Overall, a great experience!",
  "date": "2026-08-22",
  "named": true
 },
 {
  "name": "Vraj Chaubal",
  "country": "India",
  "rating": 5,
  "text": "Yatharth was super cooperative throughout the call.",
  "date": "2026-07-07",
  "named": true
 },
 {
  "name": "David Gumiro",
  "country": "South Africa",
  "rating": 5,
  "text": "Hi Yatharth, I just wanted to express my appreciation for the AWS discount you provided. It really means a lot and has made things much easier for me. Thank you for your support and guidance, I truly value it",
  "date": "2026-06-17",
  "named": true
 },
 {
  "name": "Fenil Bhandari",
  "country": "India",
  "rating": 5,
  "text": "I had a very positive experience with Yatri Cloud. They provided a discount for the exam and also shared preparation materials to help with my studies. The entire process was smooth and well-organized. Additionally, Yatharth was very friendly, supportive, and always willing to help whenever needed. I appreciate the excellent assistance and guidance provided throughout the process.",
  "date": "2026-06-08",
  "named": true
 },
 {
  "name": "Sunita Sahu",
  "country": "India",
  "rating": 5,
  "text": "Yatharth is very helpful and guided me step by step.",
  "date": "2026-05-25",
  "named": true
 },
 {
  "name": "Naveen Parihar",
  "country": "India",
  "rating": 5,
  "text": "My experience with Yatri Cloud is really amazing. Yatharth and whole team is really doing great job.",
  "date": "2026-05-25",
  "named": true
 },
 {
  "name": "Akshar Panchal",
  "country": "India",
  "rating": 5,
  "text": "Nice person, Really helped me with the exam scheduling along with the study materials. Thanks yatharth for the help.",
  "date": "2026-04-09",
  "named": true
 },
 {
  "name": "Ravindra Maghudiya",
  "country": "India",
  "rating": 5,
  "text": "I had an fruitfull decision with the Yatharth , Regarding the cloud journey and AWS Cloud Exams. It was really smooth process to book an exam with the Yatri cloud Cudose to entire Team Yatri",
  "date": "2026-04-02",
  "named": true
 },
 {
  "name": "Dhruv Patel",
  "country": "Canada",
  "rating": 5,
  "text": "The yatri cloud was helpful for my exam preperations and overall journey for my exam of AWS solution architect . Very special thanks to Yatharth Chauhan .",
  "date": "2026-03-15",
  "named": true
 },
 {
  "name": "Jay Panyda",
  "country": "India",
  "rating": 5,
  "text": "It was Smooth exprience booking the exam. THanks Yatharth for the 50% discount.",
  "date": "2026-03-09",
  "named": true
 },
 {
  "name": "Priyanka Yadav",
  "country": "India",
  "rating": 5,
  "text": "Yatharth was extremely helpful and provided comprehensive guidance  for the AWS Cloud Practitioner examination. He patiently listened to all my queries, clarified every doubt, and offered continuous support throughout the process. Truely appreciate his friendly and approachable nature.",
  "date": "2026-02-20",
  "named": true
 },
 {
  "name": "Ankush Chaudhary",
  "country": "India",
  "rating": 5,
  "text": "It was a great experiencerience on shceduling exam with Cloud Yatri, Yathart gave 50% discount on exam fee..",
  "date": "2026-02-17",
  "named": true
 },
 {
  "name": "Rohan",
  "country": "India",
  "rating": 4,
  "text": "Yatharth was helpful. Answered all queries.",
  "date": "2026-06-27",
  "named": true
 },
 {
  "name": "Anushka Khairnar",
  "country": "India",
  "rating": 5,
  "text": "It was a really  a very good experience with yatri cloud. very supportive  and helpful it was.",
  "date": "2026-10-11",
  "named": false
 },
 {
  "name": "Abhishek Chauhan",
  "country": "India",
  "rating": 5,
  "text": "Excellent Service with correct explanation, necessary help and transparency.",
  "date": "2026-07-07",
  "named": false
 },
 {
  "name": "Honey Modha",
  "country": "India",
  "rating": 5,
  "text": "Yatri Cloud is a legit platform to get discount for various certifications by companies such as AWS, Github, Oracle, Kubernetes and many more. I recommend it to students who want to opt for these certifications at discounted price rates.",
  "date": "2026-06-14",
  "named": false
 },
 {
  "name": "Hrithika S",
  "country": "India",
  "rating": 5,
  "text": "Sir explained the process clearly and slowly. So i understood it well and it was perfect.",
  "date": "2026-06-14",
  "named": false
 },
 {
  "name": "Manoj Kumar",
  "country": "India",
  "rating": 5,
  "text": "Yatri cloud is providing a real good assistance in helping professionals to learn and getting certified much appreciated",
  "date": "2026-06-12",
  "named": false
 },
 {
  "name": "Sachin Rao D",
  "country": "India",
  "rating": 5,
  "text": "Really, thanks to you; your YouTube videos have helped me learn a lot. Your content and videos are very helpful, thanks! I have learned a lot of things, and you mentioned some vouchers for certificates, which is also helpful.",
  "date": "2026-05-25",
  "named": false
 },
 {
  "name": "Jai Anand",
  "country": "India",
  "rating": 5,
  "text": "It was wonderful talking to yathrath. He guided me very well to schedule to create an aws account and scheduled exam with 50% discount. It was smooth process. I highly appreciate for his time, patience and guidance.",
  "date": "2026-05-22",
  "named": false
 },
 {
  "name": "Rohit Kumar Turangi",
  "country": "India",
  "rating": 5,
  "text": "Trust worthy, and I got 50% discount on my exam. Thankyou for you time and efforts, means a lot.",
  "date": "2026-05-10",
  "named": false
 },
 {
  "name": "Kamaakshi Kapoor",
  "country": "India",
  "rating": 5,
  "text": "Lovely experience! Very accommodating people and super nice to work with!",
  "date": "2026-04-30",
  "named": false
 },
 {
  "name": "Abhilash Maurya",
  "country": "India",
  "rating": 5,
  "text": "I had a great experience with Yatri Cloud while scheduling my AWS Cloud Practitioner exam at a 50% discount. The entire process was smooth, simple, and well-guided. Everything was handled efficiently, making it stress-free for me. Highly recommended for anyone planning to book certification exams!",
  "date": "2026-04-26",
  "named": false
 },
 {
  "name": "Maneesha Madaye",
  "country": "India",
  "rating": 5,
  "text": "What I appreciate most is that the platform brings multiple operations into one place.  Exam scheduling, customer details, and learning resources. The faster response times and more detailed help with resources. Thank you for that",
  "date": "2026-04-26",
  "named": false
 },
 {
  "name": "Sathya Siva",
  "country": "India",
  "rating": 5,
  "text": "Done My AWS Certified Solutions Architect ,  Associate (SAA-C03) thanks to Yathri Cloud",
  "date": "2026-04-01",
  "named": false
 },
 {
  "name": "Pradatta Praharaj",
  "country": "India",
  "rating": 5,
  "text": "The entire process was done within 10 minutes & the overall experience was great.",
  "date": "2026-03-31",
  "named": false
 },
 {
  "name": "Anjal Poudel",
  "country": "India",
  "rating": 5,
  "text": "I personally liked the one-to-one communication mode with the person. Overall, it was a good experience.",
  "date": "2026-03-15",
  "named": false
 },
 {
  "name": "Ranjeet Sayambar",
  "country": "India",
  "rating": 5,
  "text": "I liked how you explaine clearly. Maybe you can speak a little slower so everyone can follow. Overall, it was a good explanation.",
  "date": "2026-03-14",
  "named": false
 },
 {
  "name": "Shreyansh Singh",
  "country": "India",
  "rating": 5,
  "text": "Thank you very much for making certifications affordable. God bless you. PS-If you can provide certification offers for other vendor certifications that would be very much helpful.",
  "date": "2026-03-13",
  "named": false
 },
 {
  "name": "Mohammed Shah Nawaz Ahmed",
  "country": "India",
  "rating": 5,
  "text": "It was a smooth experience throughout. Everything was well organized and the process was seamless. Thank you",
  "date": "2026-03-12",
  "named": false
 },
 {
  "name": "Vishw Faldu",
  "country": "India",
  "rating": 5,
  "text": "its trust worthy and straight forward process to schedule any exam you want.",
  "date": "2026-02-23",
  "named": false
 },
 {
  "name": "Rahul Parmar",
  "country": "India",
  "rating": 5,
  "text": "I used Yatri Cloud study material while preparing for the AWS Certified Cloud Practitioner (CLF-C02) certification. The material was well organized, easy to understand, and covered important AWS cloud fundamentals such as core services, pricing, security, and architecture concepts. The content helped me build a strong foundation and simplified complex topics with clear explanations, making my preparation smoother and more efficient. It was especially useful for beginners starting their AWS journey. Overall, I had a positive learning experience. For further improvement, I would suggest adding more real-world examples and updated scenario-based explanations to enhance understanding.",
  "date": "2026-02-22",
  "named": false
 },
 {
  "name": "Harsh Vaidya",
  "country": "India",
  "rating": 5,
  "text": "Amazing Experience and got 50% off on cloud practitioner certificate. I thank Yatri Cloud for this discount.",
  "date": "2026-02-18",
  "named": false
 },
 {
  "name": "Bhavin Bhavsar",
  "country": "India",
  "rating": 5,
  "text": "Its very helpfull to understand scenario based question in aws saa exam by providing dumps etc. Also, Its greatful to provide 50% off voucher for exam.",
  "date": "2026-02-15",
  "named": false
 },
 {
  "name": "Shailesh Kulkarni",
  "country": "India",
  "rating": 5,
  "text": "Tones of thanks to Yathatha for 50% discount on Exam Voucher.",
  "date": "2026-02-12",
  "named": false
 },
 {
  "name": "Yogesh",
  "country": "India",
  "rating": 5,
  "text": "great service to community and very nice experience for booking exams, super simple and great initiative vy yatricloud",
  "date": "2026-02-09",
  "named": false
 },
 {
  "name": "Manish Patidar",
  "country": "India",
  "rating": 5,
  "text": "It was great experience with Yatri Cloud. Looking forward to get more support.",
  "date": "2026-02-02",
  "named": false
 },
 {
  "name": "Pravneet Singh",
  "country": "India",
  "rating": 5,
  "text": "Smooth execution and really helpful guidance for exam booking. Did not face any issues with payment as well, they are really a trustful source.",
  "date": "2026-01-31",
  "named": false
 },
 {
  "name": "Bharath S",
  "country": "India",
  "rating": 5,
  "text": "The course is very useful and well-structured, especially for beginners. The guidance and support provided by the team make learning AWS easy to understand. I highly recommend Yatri Cloud to anyone who is planning to start their AWS Cloud journey.",
  "date": "2026-01-31",
  "named": false
 },
 {
  "name": "Neel Kayasth",
  "country": "India",
  "rating": 5,
  "text": "Yatri Cloud helped me move step by step till I got my GitHub certificate. Genuinely supports you until certification. Very thankful for the full support from start to certificate.",
  "date": "2026-01-30",
  "named": false
 }
];
