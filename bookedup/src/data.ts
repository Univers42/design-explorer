export const AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100",
] as const

export interface CallItem {
  name: string
  avatar: string
  time: string
  duration: string
}

export interface ClientCall {
  id: string
  day: string
  date: string
  items: CallItem[]
}

export const CLIENT_CALLS: ClientCall[] = [
  {
    id: "c1",
    day: "MON",
    date: "18 JUL",
    items: [
      {
        name: "Amara Lewis",
        avatar: AVATARS[0],
        time: "9:30 AM - 10:30 AM",
        duration: "1hr",
      },
      {
        name: "Theo Marsh",
        avatar: AVATARS[1],
        time: "2:00 PM - 2:30 PM",
        duration: "30m",
      },
    ],
  },
  {
    id: "c2",
    day: "TUE",
    date: "19 JUL",
    items: [
      {
        name: "Nadia Okoye",
        avatar: AVATARS[2],
        time: "11:00 AM - 12:00 PM",
        duration: "1hr",
      },
    ],
  },
  {
    id: "c3",
    day: "THU",
    date: "25 JUL",
    items: [
      {
        name: "Liam Castro",
        avatar: AVATARS[3],
        time: "10:15 AM - 11:00 AM",
        duration: "45m",
      },
      {
        name: "Sofia Bianchi",
        avatar: AVATARS[1],
        time: "3:30 PM - 4:00 PM",
        duration: "30m",
      },
    ],
  },
  {
    id: "c4",
    day: "MON",
    date: "25 JUL",
    items: [
      {
        name: "Jonah Reed",
        avatar: AVATARS[0],
        time: "8:45 AM - 9:30 AM",
        duration: "45m",
      },
    ],
  },
  {
    id: "c5",
    day: "WED",
    date: "20 JUL",
    items: [
      {
        name: "Priya Anand",
        avatar: AVATARS[2],
        time: "1:00 PM - 2:00 PM",
        duration: "1hr",
      },
      {
        name: "Marco Diaz",
        avatar: AVATARS[3],
        time: "4:15 PM - 4:45 PM",
        duration: "30m",
      },
    ],
  },
]
