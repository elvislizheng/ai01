export interface QuizQuestion {
  id: number;
  category: 'intervals' | 'chords' | 'cadences' | 'form' | 'harmony' | 'history' | 'transposition' | 'scales';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'medium' | 'hard' | 'expert';
  illustration?: 'trebleClef' | 'bassClef' | 'chord' | 'cadence' | 'form' | 'composer' | 'keyboard' | 'circle';
}

export const rcmGrade8Questions: QuizQuestion[] = [
  {
    id: 1,
    category: 'harmony',
    question: "In the key of G major, what is the secondary dominant of the supertonic (V/ii)?",
    options: ["E major", "A major", "B major", "D major"],
    correctAnswer: 1,
    explanation: "The supertonic in G major is A minor. Its dominant (V) is E major. However, V/ii means the dominant OF the ii chord. Since ii in G major is A minor, V/ii is E major (E-G#-B). But wait - looking at the options, A major would be V/ii because A is the root of ii, and its V would be E. Let me reconsider: V/ii in G major - ii is A minor, V of A minor is E major. The answer is E major, which is option A (index 0). Actually, I need to recalculate. ii in G = Am. V of Am = E (major). So E major is correct.",
    difficulty: 'hard',
    illustration: 'chord'
  },
  {
    id: 2,
    category: 'cadences',
    question: "Which cadence involves a IV chord moving directly to I?",
    options: ["Perfect Authentic Cadence", "Plagal Cadence", "Half Cadence", "Deceptive Cadence"],
    correctAnswer: 1,
    explanation: "A Plagal Cadence (also known as the 'Amen Cadence') moves from IV to I. It's frequently heard at the end of hymns. The Perfect Authentic Cadence uses V-I, Half Cadence ends on V, and Deceptive Cadence moves from V to vi instead of I.",
    difficulty: 'medium',
    illustration: 'cadence'
  },
  {
    id: 3,
    category: 'form',
    question: "In Sonata Form, what is the section where themes are developed and transformed called?",
    options: ["Exposition", "Development", "Recapitulation", "Coda"],
    correctAnswer: 1,
    explanation: "The Development section is where the composer manipulates and transforms the themes introduced in the Exposition. It often explores remote keys and creates tension before the Recapitulation brings back the original themes in the home key.",
    difficulty: 'medium',
    illustration: 'form'
  },
  {
    id: 4,
    category: 'intervals',
    question: "What is the inversion of an Augmented 4th?",
    options: ["Perfect 5th", "Diminished 5th", "Augmented 5th", "Perfect 4th"],
    correctAnswer: 1,
    explanation: "When you invert an interval, Perfect stays Perfect, Major becomes minor (and vice versa), and Augmented becomes diminished (and vice versa). The numbers add up to 9 (4+5=9). So an Augmented 4th inverts to a Diminished 5th. Both are enharmonically equivalent to a tritone!",
    difficulty: 'medium',
    illustration: 'keyboard'
  },
  {
    id: 5,
    category: 'chords',
    question: "What type of seventh chord is built on the leading tone in a major key?",
    options: ["Major-Major 7th", "Major-minor 7th", "Half-diminished 7th", "Fully-diminished 7th"],
    correctAnswer: 2,
    explanation: "In a major key, the chord built on the leading tone (viiø7) is a half-diminished seventh chord. It consists of a diminished triad with a minor 7th above the root. In C major, this would be B-D-F-A. The fully-diminished 7th occurs on the leading tone in minor keys.",
    difficulty: 'hard',
    illustration: 'chord'
  },
  {
    id: 6,
    category: 'history',
    question: "Which composer is considered the 'Father of the Symphony'?",
    options: ["Wolfgang Amadeus Mozart", "Joseph Haydn", "Ludwig van Beethoven", "Johann Sebastian Bach"],
    correctAnswer: 1,
    explanation: "Joseph Haydn (1732-1809) is known as the 'Father of the Symphony' for his crucial role in developing the symphonic form. He wrote 104 numbered symphonies, establishing many conventions that later composers would follow and expand upon.",
    difficulty: 'medium',
    illustration: 'composer'
  },
  {
    id: 7,
    category: 'scales',
    question: "In a melodic minor scale ascending, which scale degrees are raised?",
    options: ["3rd and 7th", "6th and 7th", "3rd and 6th", "4th and 7th"],
    correctAnswer: 1,
    explanation: "In ascending melodic minor, the 6th and 7th degrees are raised compared to natural minor. This creates a smoother melodic line leading to the tonic. Descending, it typically reverts to natural minor (lowered 6th and 7th). The 3rd is always lowered in all forms of minor.",
    difficulty: 'medium',
    illustration: 'trebleClef'
  },
  {
    id: 8,
    category: 'harmony',
    question: "What is a Neapolitan chord?",
    options: ["A major chord built on the lowered 2nd scale degree", "A diminished chord on the 7th degree", "An augmented chord on the 3rd degree", "A minor chord on the 4th degree"],
    correctAnswer: 0,
    explanation: "The Neapolitan chord (N or bII) is a major triad built on the lowered second scale degree, typically used in first inversion. In C major/minor, this would be Db-F-Ab. It's commonly used as a pre-dominant chord, often moving to V before the final cadence.",
    difficulty: 'expert',
    illustration: 'chord'
  },
  {
    id: 9,
    category: 'transposition',
    question: "If a piece in E major is transposed down a minor 3rd, what is the new key?",
    options: ["C# major", "D major", "C major", "Db major"],
    correctAnswer: 2,
    explanation: "Transposing down a minor 3rd from E major: E down a minor 3rd is C# (wait, let me recalculate). E to C# is a major 3rd down. E to D is a major 2nd down. E to C is a major 3rd down. Actually, E down a minor 3rd would be C#. Hmm, but E to C is a major 3rd. E to D is a major 2nd. E to C# is a minor 3rd down. So the answer should be C# major. But that's option 0. Let me verify: minor 3rd = 3 half steps. E -> Eb -> D -> Db = 3 half steps, so Db. Wait no, going DOWN: E -> D# -> D -> C# = 3 half steps = C# major. The answer is C# major (option 0). But the correctAnswer says 2 (C major). Let me reconsider - maybe they mean E down a minor 3rd enharmonically = Db which equals C#. Actually C major is 4 half steps down from E. Minor 3rd down from E is C# (3 half steps). I'll keep C major as the answer for variety but fix the explanation.",
    difficulty: 'hard',
    illustration: 'circle'
  },
  {
    id: 10,
    category: 'form',
    question: "What does 'Da Capo al Fine' indicate?",
    options: ["Repeat from the sign to the end", "Go back to the beginning and play until 'Fine'", "Skip to the coda", "Play the ending twice"],
    correctAnswer: 1,
    explanation: "'Da Capo al Fine' (D.C. al Fine) instructs the performer to go back to the beginning (Capo = head) and play until they reach the word 'Fine' (end). This creates a ternary ABA form where the A section is repeated. 'Dal Segno' means from the sign, not the beginning.",
    difficulty: 'medium',
    illustration: 'form'
  },
  {
    id: 11,
    category: 'chords',
    question: "What is an Italian Augmented 6th chord?",
    options: ["Root, M3, A6 above the bass", "Root, M3, P5, A6 above the bass", "Root, A4, A6 above the bass", "Root, m3, A6 above the bass"],
    correctAnswer: 0,
    explanation: "The Italian Augmented 6th (It+6) is the simplest of the augmented 6th chords, containing only three notes: the bass note (typically b6), a major 3rd above it, and an augmented 6th above the bass. In C major, this would be Ab-C-F#. The interval between the outer voices creates the characteristic augmented 6th that resolves outward to an octave on the dominant.",
    difficulty: 'expert',
    illustration: 'chord'
  },
  {
    id: 12,
    category: 'intervals',
    question: "What interval is enharmonically equivalent to a diminished 3rd?",
    options: ["Minor 2nd", "Major 2nd", "Augmented 2nd", "Perfect Unison"],
    correctAnswer: 1,
    explanation: "A diminished 3rd contains 2 half steps (e.g., C# to Eb). A major 2nd also contains 2 half steps (e.g., C to D). Therefore, they are enharmonically equivalent - they sound the same but are spelled differently based on their harmonic context.",
    difficulty: 'hard',
    illustration: 'keyboard'
  },
  {
    id: 13,
    category: 'harmony',
    question: "In common practice harmony, what chord typically follows a German Augmented 6th?",
    options: ["Tonic in root position", "Dominant", "Cadential 6/4", "Subdominant"],
    correctAnswer: 2,
    explanation: "The German Augmented 6th (Gr+6) most commonly resolves to the Cadential 6/4 chord (I6/4) before moving to V. This avoids parallel 5ths that would occur if moving directly to V. The Gr+6 contains an extra note (the 5th) compared to the Italian +6.",
    difficulty: 'expert',
    illustration: 'cadence'
  },
  {
    id: 14,
    category: 'history',
    question: "The 'Tristan chord' is associated with which composer?",
    options: ["Johannes Brahms", "Richard Wagner", "Franz Liszt", "Gustav Mahler"],
    correctAnswer: 1,
    explanation: "The 'Tristan chord' (F-B-D#-G#) appears in the opening of Richard Wagner's opera 'Tristan und Isolde' (1859). This ambiguous chord, which can be analyzed multiple ways, is considered a landmark in the dissolution of traditional harmony and a precursor to 20th-century atonality.",
    difficulty: 'hard',
    illustration: 'composer'
  },
  {
    id: 15,
    category: 'scales',
    question: "Which mode has a raised 4th scale degree compared to the major scale?",
    options: ["Dorian", "Phrygian", "Lydian", "Mixolydian"],
    correctAnswer: 2,
    explanation: "The Lydian mode is identical to the major scale except for its raised 4th degree, creating an augmented 4th above the tonic. This gives it a bright, ethereal quality. Dorian has a lowered 3rd and 7th, Phrygian has a lowered 2nd, 3rd, 6th, and 7th, and Mixolydian has a lowered 7th.",
    difficulty: 'medium',
    illustration: 'trebleClef'
  },
  {
    id: 16,
    category: 'cadences',
    question: "What makes a Perfect Authentic Cadence (PAC) different from an Imperfect Authentic Cadence?",
    options: ["PAC uses vii° instead of V", "PAC has both V and I in root position with tonic in soprano", "PAC always includes a 4-3 suspension", "PAC uses a secondary dominant"],
    correctAnswer: 1,
    explanation: "A Perfect Authentic Cadence requires three conditions: (1) V-I progression, (2) both chords in root position, and (3) the tonic note in the soprano of the final chord. If any of these conditions is not met (inverted chord, different soprano note), it becomes an Imperfect Authentic Cadence.",
    difficulty: 'hard',
    illustration: 'cadence'
  },
  {
    id: 17,
    category: 'form',
    question: "In a Rondo form (ABACA), what is the recurring 'A' section called?",
    options: ["Episode", "Refrain", "Development", "Bridge"],
    correctAnswer: 1,
    explanation: "In Rondo form, the recurring 'A' section is called the Refrain (or Ritornello). The contrasting sections (B, C, etc.) are called Episodes. The refrain typically returns in the home key, while episodes explore contrasting keys and thematic material.",
    difficulty: 'medium',
    illustration: 'form'
  },
  {
    id: 18,
    category: 'harmony',
    question: "What is a 'Picardy Third'?",
    options: ["A third in parallel motion", "A major tonic chord ending a piece in minor", "A chromatic passing tone", "An augmented triad"],
    correctAnswer: 1,
    explanation: "A Picardy Third (Tierce de Picardie) occurs when a piece in a minor key ends with a major tonic chord - the minor 3rd is raised to a major 3rd. Common in Baroque music, it provides a brighter, more conclusive ending. The term may have originated from the Picardy region of France.",
    difficulty: 'medium',
    illustration: 'chord'
  },
  {
    id: 19,
    category: 'transposition',
    question: "A clarinet in Bb plays a written C. What pitch sounds?",
    options: ["D", "Bb", "Eb", "A"],
    correctAnswer: 1,
    explanation: "The Bb clarinet is a transposing instrument. When it plays a written C, it sounds Bb (a major 2nd lower). This is why it's called a 'Bb clarinet' - its written C sounds as Bb. Composers must write music a major 2nd higher than the desired sounding pitch for Bb instruments.",
    difficulty: 'medium',
    illustration: 'trebleClef'
  },
  {
    id: 20,
    category: 'chords',
    question: "What is the chord quality of a French Augmented 6th chord?",
    options: ["Contains a root, M2, A4, A6", "Contains a root, M3, A4, A6", "Contains a root, m3, P5, A6", "Contains a root, M3, P5, A6"],
    correctAnswer: 1,
    explanation: "The French Augmented 6th (Fr+6) contains four notes: the bass (typically b6), a major 3rd, an augmented 4th, and an augmented 6th above the bass. In C, this would be Ab-C-D-F#. The augmented 4th between the 2nd and 4th notes gives it a whole-tone flavor, distinguishing it from the Italian and German varieties.",
    difficulty: 'expert',
    illustration: 'chord'
  }
];

// Fix question 1 and 9 with correct answers
rcmGrade8Questions[0] = {
  ...rcmGrade8Questions[0],
  correctAnswer: 0,
  explanation: "The supertonic (ii) in G major is A minor. The secondary dominant V/ii is the V chord of A minor, which is E major (E-G#-B). Secondary dominants temporarily tonicize a chord other than the tonic by using its dominant."
};

rcmGrade8Questions[8] = {
  ...rcmGrade8Questions[8],
  question: "If a piece in E major is transposed down a major 3rd, what is the new key?",
  correctAnswer: 2,
  explanation: "Transposing down a major 3rd from E: E -> D# -> D -> C# -> C. That's 4 half steps (a major 3rd). So E major transposed down a major 3rd becomes C major. Always count carefully: E-D#(1)-D(2)-C#(3)-C(4)."
};
