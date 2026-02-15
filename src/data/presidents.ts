export interface PresidentEvent {
  year: number;
  description: string;
}

export interface President {
  name: string;
  party: 'Democratic' | 'Republican' | 'Democratic-Republican' | 'Whig' | 'Federalist' | 'Independent' | 'National Union';
  startDate: string; // YYYY-MM-DD
  endDate: string | null; // null = current
  events: PresidentEvent[];
  imageInitials?: string;
}

export const presidents: President[] = [
  {
    name: 'George Washington',
    party: 'Independent',
    startDate: '1789-04-30',
    endDate: '1797-03-04',
    events: [
      { year: 1789, description: 'First presidential inauguration' },
      { year: 1791, description: 'Bill of Rights ratified' },
      { year: 1793, description: 'Neutrality Proclamation issued' },
    ],
  },
  {
    name: 'John Adams',
    party: 'Federalist',
    startDate: '1797-03-04',
    endDate: '1801-03-04',
    events: [
      { year: 1798, description: 'Alien and Sedition Acts signed' },
      { year: 1800, description: 'Capital moved to Washington, D.C.' },
    ],
  },
  {
    name: 'Thomas Jefferson',
    party: 'Democratic-Republican',
    startDate: '1801-03-04',
    endDate: '1809-03-04',
    events: [
      { year: 1803, description: 'Louisiana Purchase doubles U.S. size' },
      { year: 1804, description: 'Lewis & Clark expedition begins' },
      { year: 1807, description: 'Embargo Act restricts foreign trade' },
    ],
  },
  {
    name: 'James Madison',
    party: 'Democratic-Republican',
    startDate: '1809-03-04',
    endDate: '1817-03-04',
    events: [
      { year: 1812, description: 'War of 1812 begins with Britain' },
      { year: 1814, description: 'British burn the White House' },
      { year: 1815, description: 'Battle of New Orleans' },
    ],
  },
  {
    name: 'James Monroe',
    party: 'Democratic-Republican',
    startDate: '1817-03-04',
    endDate: '1825-03-04',
    events: [
      { year: 1820, description: 'Missouri Compromise signed' },
      { year: 1823, description: 'Monroe Doctrine declared' },
    ],
  },
  {
    name: 'John Quincy Adams',
    party: 'Democratic-Republican',
    startDate: '1825-03-04',
    endDate: '1829-03-04',
    events: [
      { year: 1825, description: 'Erie Canal completed' },
      { year: 1828, description: '"Tariff of Abominations" passed' },
    ],
  },
  {
    name: 'Andrew Jackson',
    party: 'Democratic',
    startDate: '1829-03-04',
    endDate: '1837-03-04',
    events: [
      { year: 1830, description: 'Indian Removal Act signed' },
      { year: 1832, description: 'Vetoes the National Bank recharter' },
      { year: 1835, description: 'National debt paid off entirely' },
    ],
  },
  {
    name: 'Martin Van Buren',
    party: 'Democratic',
    startDate: '1837-03-04',
    endDate: '1841-03-04',
    events: [
      { year: 1837, description: 'Panic of 1837 economic crisis' },
      { year: 1838, description: 'Trail of Tears forced relocations' },
    ],
  },
  {
    name: 'William Henry Harrison',
    party: 'Whig',
    startDate: '1841-03-04',
    endDate: '1841-04-04',
    events: [
      { year: 1841, description: 'Dies 31 days into presidency' },
    ],
  },
  {
    name: 'John Tyler',
    party: 'Whig',
    startDate: '1841-04-04',
    endDate: '1845-03-04',
    events: [
      { year: 1842, description: 'Webster-Ashburton Treaty with Britain' },
      { year: 1845, description: 'Texas annexed to the Union' },
    ],
  },
  {
    name: 'James K. Polk',
    party: 'Democratic',
    startDate: '1845-03-04',
    endDate: '1849-03-04',
    events: [
      { year: 1846, description: 'Mexican-American War begins' },
      { year: 1848, description: 'Gold discovered at Sutter\'s Mill' },
      { year: 1848, description: 'Treaty of Guadalupe Hidalgo signed' },
    ],
  },
  {
    name: 'Zachary Taylor',
    party: 'Whig',
    startDate: '1849-03-04',
    endDate: '1850-07-09',
    events: [
      { year: 1849, description: 'California Gold Rush in full swing' },
      { year: 1850, description: 'Dies in office after 16 months' },
    ],
  },
  {
    name: 'Millard Fillmore',
    party: 'Whig',
    startDate: '1850-07-09',
    endDate: '1853-03-04',
    events: [
      { year: 1850, description: 'Compromise of 1850 enacted' },
      { year: 1852, description: 'Uncle Tom\'s Cabin published' },
    ],
  },
  {
    name: 'Franklin Pierce',
    party: 'Democratic',
    startDate: '1853-03-04',
    endDate: '1857-03-04',
    events: [
      { year: 1854, description: 'Kansas-Nebraska Act inflames slavery debate' },
      { year: 1856, description: '"Bleeding Kansas" violence erupts' },
    ],
  },
  {
    name: 'James Buchanan',
    party: 'Democratic',
    startDate: '1857-03-04',
    endDate: '1861-03-04',
    events: [
      { year: 1857, description: 'Dred Scott decision by Supreme Court' },
      { year: 1860, description: 'South Carolina secedes from the Union' },
    ],
  },
  {
    name: 'Abraham Lincoln',
    party: 'Republican',
    startDate: '1861-03-04',
    endDate: '1865-04-15',
    events: [
      { year: 1861, description: 'Civil War begins at Fort Sumter' },
      { year: 1863, description: 'Emancipation Proclamation issued' },
      { year: 1865, description: 'Assassinated at Ford\'s Theatre' },
    ],
  },
  {
    name: 'Andrew Johnson',
    party: 'National Union',
    startDate: '1865-04-15',
    endDate: '1869-03-04',
    events: [
      { year: 1865, description: '13th Amendment abolishes slavery' },
      { year: 1867, description: 'Alaska purchased from Russia' },
      { year: 1868, description: 'Impeached by the House (acquitted)' },
    ],
  },
  {
    name: 'Ulysses S. Grant',
    party: 'Republican',
    startDate: '1869-03-04',
    endDate: '1877-03-04',
    events: [
      { year: 1869, description: 'Transcontinental Railroad completed' },
      { year: 1870, description: '15th Amendment grants voting rights' },
      { year: 1873, description: 'Panic of 1873 triggers depression' },
    ],
  },
  {
    name: 'Rutherford B. Hayes',
    party: 'Republican',
    startDate: '1877-03-04',
    endDate: '1881-03-04',
    events: [
      { year: 1877, description: 'Reconstruction era ends' },
      { year: 1878, description: 'Edison invents the phonograph' },
    ],
  },
  {
    name: 'James A. Garfield',
    party: 'Republican',
    startDate: '1881-03-04',
    endDate: '1881-09-19',
    events: [
      { year: 1881, description: 'Assassinated after 200 days in office' },
    ],
  },
  {
    name: 'Chester A. Arthur',
    party: 'Republican',
    startDate: '1881-09-19',
    endDate: '1885-03-04',
    events: [
      { year: 1882, description: 'Chinese Exclusion Act signed' },
      { year: 1883, description: 'Pendleton Civil Service Reform Act' },
    ],
  },
  {
    name: 'Grover Cleveland',
    party: 'Democratic',
    startDate: '1885-03-04',
    endDate: '1889-03-04',
    events: [
      { year: 1886, description: 'Statue of Liberty dedicated' },
      { year: 1887, description: 'Interstate Commerce Act signed' },
    ],
  },
  {
    name: 'Benjamin Harrison',
    party: 'Republican',
    startDate: '1889-03-04',
    endDate: '1893-03-04',
    events: [
      { year: 1890, description: 'Sherman Antitrust Act passed' },
      { year: 1890, description: 'Wounded Knee massacre' },
    ],
  },
  {
    name: 'Grover Cleveland',
    party: 'Democratic',
    startDate: '1893-03-04',
    endDate: '1897-03-04',
    events: [
      { year: 1893, description: 'Panic of 1893 economic crisis' },
      { year: 1894, description: 'Pullman Strike suppressed' },
    ],
  },
  {
    name: 'William McKinley',
    party: 'Republican',
    startDate: '1897-03-04',
    endDate: '1901-09-14',
    events: [
      { year: 1898, description: 'Spanish-American War' },
      { year: 1900, description: 'Gold Standard Act signed' },
      { year: 1901, description: 'Assassinated in Buffalo, NY' },
    ],
  },
  {
    name: 'Theodore Roosevelt',
    party: 'Republican',
    startDate: '1901-09-14',
    endDate: '1909-03-04',
    events: [
      { year: 1903, description: 'Panama Canal construction begins' },
      { year: 1906, description: 'Pure Food and Drug Act signed' },
      { year: 1906, description: 'San Francisco earthquake' },
    ],
  },
  {
    name: 'William Howard Taft',
    party: 'Republican',
    startDate: '1909-03-04',
    endDate: '1913-03-04',
    events: [
      { year: 1909, description: 'NAACP founded' },
      { year: 1912, description: 'Titanic sinks on maiden voyage' },
    ],
  },
  {
    name: 'Woodrow Wilson',
    party: 'Democratic',
    startDate: '1913-03-04',
    endDate: '1921-03-04',
    events: [
      { year: 1917, description: 'U.S. enters World War I' },
      { year: 1918, description: 'Spanish Flu pandemic begins' },
      { year: 1920, description: '19th Amendment: women\'s suffrage' },
    ],
  },
  {
    name: 'Warren G. Harding',
    party: 'Republican',
    startDate: '1921-03-04',
    endDate: '1923-08-02',
    events: [
      { year: 1921, description: 'First radio broadcast of a presidential speech' },
      { year: 1923, description: 'Dies in office' },
    ],
  },
  {
    name: 'Calvin Coolidge',
    party: 'Republican',
    startDate: '1923-08-02',
    endDate: '1929-03-04',
    events: [
      { year: 1924, description: 'Indian Citizenship Act signed' },
      { year: 1927, description: 'Lindbergh\'s transatlantic flight' },
    ],
  },
  {
    name: 'Herbert Hoover',
    party: 'Republican',
    startDate: '1929-03-04',
    endDate: '1933-03-04',
    events: [
      { year: 1929, description: 'Stock market crash begins Great Depression' },
      { year: 1931, description: 'Empire State Building completed' },
    ],
  },
  {
    name: 'Franklin D. Roosevelt',
    party: 'Democratic',
    startDate: '1933-03-04',
    endDate: '1945-04-12',
    events: [
      { year: 1933, description: 'New Deal programs launched' },
      { year: 1941, description: 'Pearl Harbor — U.S. enters WWII' },
      { year: 1944, description: 'D-Day invasion of Normandy' },
    ],
  },
  {
    name: 'Harry S. Truman',
    party: 'Democratic',
    startDate: '1945-04-12',
    endDate: '1953-01-20',
    events: [
      { year: 1945, description: 'Atomic bombs dropped; WWII ends' },
      { year: 1948, description: 'Marshall Plan rebuilds Europe' },
      { year: 1950, description: 'Korean War begins' },
    ],
  },
  {
    name: 'Dwight D. Eisenhower',
    party: 'Republican',
    startDate: '1953-01-20',
    endDate: '1961-01-20',
    events: [
      { year: 1954, description: 'Brown v. Board of Education ruling' },
      { year: 1956, description: 'Interstate Highway System launched' },
      { year: 1957, description: 'Sputnik launches the Space Race' },
    ],
  },
  {
    name: 'John F. Kennedy',
    party: 'Democratic',
    startDate: '1961-01-20',
    endDate: '1963-11-22',
    events: [
      { year: 1961, description: 'Bay of Pigs invasion' },
      { year: 1962, description: 'Cuban Missile Crisis' },
      { year: 1963, description: 'Assassinated in Dallas' },
    ],
  },
  {
    name: 'Lyndon B. Johnson',
    party: 'Democratic',
    startDate: '1963-11-22',
    endDate: '1969-01-20',
    events: [
      { year: 1964, description: 'Civil Rights Act signed' },
      { year: 1965, description: 'Medicare and Medicaid created' },
      { year: 1969, description: 'Moon landing (Apollo 11)' },
    ],
  },
  {
    name: 'Richard Nixon',
    party: 'Republican',
    startDate: '1969-01-20',
    endDate: '1974-08-09',
    events: [
      { year: 1969, description: 'First moon landing' },
      { year: 1972, description: 'Watergate break-in' },
      { year: 1974, description: 'Resigns from office' },
    ],
  },
  {
    name: 'Gerald Ford',
    party: 'Republican',
    startDate: '1974-08-09',
    endDate: '1977-01-20',
    events: [
      { year: 1974, description: 'Pardons Richard Nixon' },
      { year: 1975, description: 'Fall of Saigon ends Vietnam War' },
    ],
  },
  {
    name: 'Jimmy Carter',
    party: 'Democratic',
    startDate: '1977-01-20',
    endDate: '1981-01-20',
    events: [
      { year: 1978, description: 'Camp David Accords signed' },
      { year: 1979, description: 'Iran Hostage Crisis begins' },
      { year: 1979, description: 'Three Mile Island nuclear accident' },
    ],
  },
  {
    name: 'Ronald Reagan',
    party: 'Republican',
    startDate: '1981-01-20',
    endDate: '1989-01-20',
    events: [
      { year: 1981, description: 'Survives assassination attempt' },
      { year: 1986, description: 'Space Shuttle Challenger disaster' },
      { year: 1987, description: '"Tear down this wall" speech in Berlin' },
    ],
  },
  {
    name: 'George H. W. Bush',
    party: 'Republican',
    startDate: '1989-01-20',
    endDate: '1993-01-20',
    events: [
      { year: 1989, description: 'Berlin Wall falls' },
      { year: 1990, description: 'Americans with Disabilities Act signed' },
      { year: 1991, description: 'Gulf War / Operation Desert Storm' },
    ],
  },
  {
    name: 'Bill Clinton',
    party: 'Democratic',
    startDate: '1993-01-20',
    endDate: '2001-01-20',
    events: [
      { year: 1993, description: 'World Wide Web goes mainstream' },
      { year: 1998, description: 'Impeached by the House (acquitted)' },
      { year: 2000, description: 'Y2K scare; dot-com bubble peaks' },
    ],
  },
  {
    name: 'George W. Bush',
    party: 'Republican',
    startDate: '2001-01-20',
    endDate: '2009-01-20',
    events: [
      { year: 2001, description: 'September 11 attacks' },
      { year: 2003, description: 'Iraq War begins' },
      { year: 2008, description: 'Great Recession / financial crisis' },
    ],
  },
  {
    name: 'Barack Obama',
    party: 'Democratic',
    startDate: '2009-01-20',
    endDate: '2017-01-20',
    events: [
      { year: 2010, description: 'Affordable Care Act signed' },
      { year: 2011, description: 'Osama bin Laden killed' },
      { year: 2015, description: 'Same-sex marriage legalized nationwide' },
    ],
  },
  {
    name: 'Donald Trump',
    party: 'Republican',
    startDate: '2017-01-20',
    endDate: '2021-01-20',
    events: [
      { year: 2017, description: 'Travel ban executive order' },
      { year: 2020, description: 'COVID-19 pandemic begins' },
      { year: 2021, description: 'January 6 Capitol breach' },
    ],
  },
  {
    name: 'Joe Biden',
    party: 'Democratic',
    startDate: '2021-01-20',
    endDate: '2025-01-20',
    events: [
      { year: 2021, description: 'COVID vaccine rollout accelerates' },
      { year: 2022, description: 'Infrastructure Investment Act takes effect' },
      { year: 2023, description: 'AI revolution goes mainstream' },
    ],
  },
  {
    name: 'Donald Trump',
    party: 'Republican',
    startDate: '2025-01-20',
    endDate: null,
    events: [
      { year: 2025, description: 'Returns to office for second term' },
    ],
  },
];
