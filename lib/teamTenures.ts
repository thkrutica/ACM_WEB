// Previous team data. Photos live in /public/Team_Tenures/<year>/
// TO EDIT: change a name/role below. TO ADD someone: drop the photo in the year's folder and add a line.
// Order inside each year is the display order (top leaders first).

export interface TenureMember {
  name: string;
  role: string;
  image: string; // file name inside the year's folder
  linkedin?: string;
  email?: string;
}

export interface Tenure {
  id: string;
  label: string;
  folder: string;
  leaderCount: number; // how many people (from the top) get the big cards
  members: TenureMember[];
}

export const TENURES: Tenure[] = [
  {
    id: '2025-2026',
    label: 'Team 2025-26',
    folder: '/Team_Tenures/2025-2026/',
    leaderCount: 6,
    members: [
      { name: 'Ritu Gulia', role: 'Faculty Sponsor', image: 'RituGulia_FacultySponsor.jpeg' },
      { name: 'Kritagya', role: 'Chairperson', image: 'kritagya_Leader.jpg' },
      { name: 'Kovidh', role: 'Co-Leader', image: 'kovidh_CoLeader.jpg' },
      { name: 'Ananya', role: 'Secretary', image: 'ananya_Secretary.jpg' },
      { name: 'Preksha Rawat', role: 'Associate Secretary', image: 'Preksha_RawatAssociateSecretary.jpeg' },
      { name: 'Ishan Jain', role: 'Treasurer', image: 'Ishan_Treasurer.jpeg' },
      { name: 'Khyati', role: 'Technical Lead', image: 'TechnicalLead_Khyati.jpg' },
      { name: 'Aakarsh Mishra', role: 'Webmaster', image: 'WebMaster_AakarshMishra.jpg' },
      { name: 'Dev', role: 'Web Development', image: 'Webdev_Dev.png' },
      { name: 'Garv', role: 'Membership Chair', image: 'Garv_membership_chair.jpg' },
      { name: 'Bhavya Bhushan Sharma', role: 'Event Organiser', image: 'Bhavya_Bhushan_Sharma_Event_Organiser.jpeg' },
      { name: 'Aryan', role: 'Event Organiser', image: 'Event-Organizer_Aryan.jpg' },
      { name: 'Yuvika', role: 'Design Team', image: 'Design_Yuvika.jpg' },
      { name: 'Kriti Jain', role: 'Design Team', image: 'Kriti_Jain_DesignTeam.jpeg' },
      { name: 'Chhavi', role: 'Design Team', image: 'Chhavi_DesignTeam.png' },
      { name: 'Milan Saini', role: 'Social Team', image: 'Milan_Saini_SocialTeam.jpeg' },
      { name: 'Pawni', role: 'Social Team', image: 'Social_Pawni.jpeg' },
      { name: 'Kavya Dev', role: 'Social Team', image: 'KavyaDev_SocialTeam.png' },
      { name: 'Mononit Singh Rajput', role: 'Photography Team', image: 'Mononit_Singh_Rajput_PhotographyTeam.jpeg' },
    ],
  },
  {
    id: '2024-2025',
    label: 'Team 2024-25',
    folder: '/Team_Tenures/2024-2025/',
    leaderCount: 5,
    members: [
      { name: 'Kartick', role: 'Chairperson', image: 'kartick_Chairperson.jpg' },
      { name: 'Ananya', role: 'Vice Chairperson', image: 'ananya_Vice_Chairperson.jpeg' },
      { name: 'Kishika', role: 'Secretary', image: 'kishika_Secretary.png' },
      { name: 'Ananya', role: 'Secretary Associate', image: 'ananya_Secretary_Associate.jpg' },
      { name: 'Danish', role: 'Treasurer', image: 'danish_Treasurer.jpg' },
      { name: 'Adityan', role: 'Operation Head', image: 'adityan_OperationHead.jpg' },
      { name: 'Kritagya', role: 'Webmaster', image: 'kritagya_WebMaster.jpg' },
      { name: 'Naman', role: 'Web Associate', image: 'naman_WebAssociate.jpeg' },
      { name: 'Yuvraj', role: 'Web Associate', image: 'yuvraj_WebAssociate.jpeg' },
      { name: 'Aashi', role: 'Membership Chair', image: 'aashi_MembershipChair.jpg' },
      { name: 'Prateek', role: 'Design Head', image: 'prateek_DesignHead.jpeg' },
      { name: 'Kamil', role: 'Design Associate', image: 'kamil_DesignAssociate.jpg' },
      { name: 'Shubham', role: 'Social Head', image: 'shubham_SocialHead.jpg' },
      { name: 'Kovidh', role: 'Social Associate', image: 'kovidh_SocialAssociate.jpg' },
      { name: 'Sanjam', role: 'Social Associate', image: 'sanjam_SocialAssociate.jpg' },
      { name: 'Akshit', role: 'PR & Outreach Head', image: 'akshit_PROutreachHead.jpeg' },
      { name: 'Harshita', role: 'PR & Outreach Associate', image: 'harshita_PROutreachAssociate.png' },
      { name: 'Harshit', role: 'PR & Outreach Associate', image: 'harshit_PROutreachAssociate.jpeg' },
      { name: 'Vansh', role: 'Discipline Head', image: 'vansh_DisciplineHead.jpg' },
      { name: 'Aakash', role: 'Discipline Associate', image: 'aakash_DisciplineAssociate.jpg' },
      { name: 'Akif', role: 'Discipline Associate', image: 'akif_DisciplineAssociate.jpg' },
      { name: 'Isha', role: 'Discipline Associate', image: 'isha_DisiciplineAssociate.jpg' },
      { name: 'Brahmjyot', role: 'Videographer', image: 'brahmjyot_VideoGrapher.jpg' },
      { name: 'Kartick', role: 'Videographer', image: 'kartick_VideoGrapher.jpg' },
      { name: 'Abhinav', role: 'Team Member', image: 'abhinav.jpg' },
    ],
  },
];
