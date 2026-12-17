import About from '../pages/guest/journal/About'
import Archives from '../pages/guest/articles/Archives'
import ArticleDetail from '../pages/guest/articles/ArticleDetail'
import ArticleProcessingCharges from '../pages/guest/policies/ArticleProcessingCharges'
import AuthorGuidelines from '../pages/guest/authors/AuthorGuidelines'
import Contact from '../pages/guest/journal/Contact'
import CopyrightNotice from '../pages/guest/policies/CopyrightNotice'
import CopyrightStatement from '../pages/guest/policies/CopyrightStatement'
import EditorialBoard from '../pages/guest/journal/EditorialBoard'
import EditorialMasthead from '../pages/guest/journal/EditorialMasthead'
import Filter from '../pages/guest/articles/Filter'
import FocusAndScope from '../pages/guest/policies/FocusAndScope'
import Home from '../pages/guest/Home'
import JournalIndexing from '../pages/guest/policies/JournalIndexing'
import Login from '../pages/guest/account/Login'
import OpenAccessStatement from '../pages/guest/policies/OpenAccessStatement'
import PeerReviewProcess from '../pages/guest/policies/PeerReviewProcess'
import PlagiarismPolicy from '../pages/guest/policies/PlagiarismPolicy'
import PrivacyStatement from '../pages/guest/journal/PrivacyStatement'
import PublicationEthics from '../pages/guest/policies/PublicationEthics'
import PublicationFrequency from '../pages/guest/policies/PublicationFrequency'
import Register from '../pages/guest/account/Register'
import ReviewerBoard from '../pages/guest/journal/ReviewerBoard'
import Search from '../pages/guest/articles/Search'
import Submissions from '../pages/guest/authors/Submissions'

// Guest pages in Figma order (01–25).
export const guestRoutes = {
  'home': { title: 'Home', component: Home },
  'filter': { title: 'Filter', component: Filter },
  'archives': { title: 'Archives', component: Archives },
  'about': { title: 'About the Journal', component: About },
  'search': { title: 'Search', component: Search },
  'register': { title: 'Register', component: Register },
  'login': { title: 'Login', component: Login },
  'submissions': { title: 'Submissions', component: Submissions },
  'editorial-masthead': { title: 'Editorial Masthead', component: EditorialMasthead },
  'privacy-statement': { title: 'Privacy Statement', component: PrivacyStatement },
  'contact': { title: 'Contact', component: Contact },
  'editorial-board': { title: 'Editorial Board', component: EditorialBoard },
  'reviewer-board': { title: 'Reviewer Board', component: ReviewerBoard },
  'focus-and-scope': { title: 'Focus and Scope', component: FocusAndScope },
  'peer-review-process': { title: 'Peer Review Process', component: PeerReviewProcess },
  'publication-ethics': { title: 'Publication Ethics', component: PublicationEthics },
  'copyright-notice': { title: 'Copyright Notice', component: CopyrightNotice },
  'copyright-statement': { title: 'Copyright Statement', component: CopyrightStatement },
  'apc': { title: 'Article Processing Charges (APC)', component: ArticleProcessingCharges },
  'plagiarism-policy': { title: 'Plagiarism Policy', component: PlagiarismPolicy },
  'open-access-statement': { title: 'Open Access Statement', component: OpenAccessStatement },
  'journal-indexing': { title: 'Journal Indexing', component: JournalIndexing },
  'publication-frequency': { title: 'Publication Frequency', component: PublicationFrequency },
  'author-guidelines': { title: 'Author Guidelines', component: AuthorGuidelines },
  'article-detail': { title: 'Article Detail', component: ArticleDetail },
}
