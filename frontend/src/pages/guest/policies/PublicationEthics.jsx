import React from 'react'
import PolicyPage from '../../../components/policies/PolicyPage'

const sections = [
  {
    title: 'Authors',
    paragraphs: [
      'Submit original work and credit the people whose research you use. Cite the source of borrowed ideas, text, figures and datasets. Tell the editor about any related manuscripts and avoid submitting the same paper to several journals at once.',
      'Describe how you selected study sites, collected observations and analyzed the data. Report results that challenge your hypothesis as well as those that support it. Explain any exclusions, such as field plots lost to flooding.',
      'Agree on authorship before submission and ask every author to approve the final manuscript. Disclose funding and potential conflicts of interest. If you discover an error after publication, contact the editor and explain how it affects the findings.',
    ],
  },
  {
    title: 'Editors',
    paragraphs: [
      'Assess each manuscript on the strength of its evidence, the clarity of its methods and its relevance to the journal. Choose reviewers with appropriate expertise and give authors clear reasons for editorial decisions.',
      'Keep unpublished manuscripts and reviewer identities confidential. If you have a personal, financial or professional interest in a submission, ask another editor to manage the review and make the decision.',
      'Investigate concerns about plagiarism, data integrity or authorship. Give the people involved a chance to respond, document the evidence and explain any correction or retraction to readers.',
    ],
  },
  {
    title: 'Reviewers',
    paragraphs: [
      'Accept a review only when you have the expertise and time to complete it. Tell the editor about competing interests, including recent collaborations with the authors, before you agree to review.',
      'Treat the manuscript and supporting data as confidential. Ask the editor before involving a colleague. Do not use unpublished findings in your own research or share them with others.',
      'Focus your comments on the work. Identify the evidence behind each concern and distinguish essential revisions from optional suggestions. Report suspected misconduct privately to the editor with specific examples.',
    ],
  },
]

export default function PublicationEthics() {
  return <PolicyPage label="Journal Policy" heading="Publication Ethics" sections={sections} />
}
