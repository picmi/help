export function sidebarBusiness() {
    return [
        { text: 'FAQs', link: '/business/faqs' },
        { text: 'PICMI at a glance', link: '/business/about-picmi/picmi-at-a-glance' },
        {
            text: 'Getting Started',
            collapsed: true,
            items: [
                { text: 'Recruiting people (employment)', link: '/business/about-picmi/recruiting-people' },
                { text: 'Engaging organisations (services)', link: '/business/about-picmi/engaging-organisations' },
                { text: 'Understanding users', link: '/business/about-picmi/understanding-users' },
                { text: 'Understanding applications', link: '/business/about-picmi/applications' },
                { text: 'Understanding employment jobs', link: '/business/about-picmi/employment-job-elements' },
                { text: 'Understanding service proposals', link: '/business/about-picmi/service-proposal-elements' },
                {
                    text: 'Understanding intake limits',
                    link: '/business/about-picmi/understanding-intake'
                },
                { text: 'Understanding workflows', link: '/business/about-picmi/understanding-workflows' },
                {
                    text: 'Understanding workflow library items',
                    link: '/business/about-picmi/understanding-workflow-items'
                },
                { text: 'Understanding billing', link: '/business/about-picmi/billing' },
                { text: 'Invoices', link: '/business/article/invoices' },
                {
                    text: 'Understanding using PICMI', collapsed: false, items: [
                        { text: 'Search filters', link: '/business/article/search' },
                        { text: 'Customise columns', link: '/business/article/customise-columns' },
                        { text: 'Dates', link: '/business/about-picmi/dates' },
                    ]
                },
                { text: 'Understanding notifications', link: '/business/article/notifications' },
                { text: 'Storing biometric data', link: '/business/about-picmi/storing-biometric-data' },
                {
                    text: 'Language support',
                    link: '/business/about-picmi/language-support-translations'
                },
                { text: 'Creating an account', link: '/business/article/creating-an-account' },
            ]
        },
        {
            text: 'Guides',
            collapsed: false,
            items: [
                {
                    text: 'Understanding jobs, roles, contracts, and applications',
                    link: '/business/guide/understanding-picmi-vs-you'
                },
                {
                    text: 'Upcoming season—returning and new workers',
                    link: '/business/guide/upcoming-season'
                },
                {
                    text: 'Group hiring onsite',
                    link: '/business/guide/group-hiring-onsite'
                },
                {
                    text: 'Workflows',
                    collapsed: true,
                    items: [
                        {
                            text: 'Creating a workflow',
                            link: '/business/guide/workflows/creating-a-workflow'
                        },
                        {
                            text: 'Updating documents on a workflow',
                            link: '/business/guide/workflows/updating-workflow-documents'
                        },
                    ],
                },
                {
                    text: 'Proposals',
                    collapsed: true,
                    items: [
                        {
                            text: 'Kiwifruit template',
                            link: '/business/guide/services/kiwifruit-template'
                        },
                        {
                            text: 'Prepare or update a kiwifruit services agreement',
                            link: '/business/guide/services/preparing-or-updating-kiwifruit-service-agreement'
                        },
                        {
                            text: 'Orchard profile & services required',
                            link: '/business/guide/services/orchard-profile-and-services-required'
                        },
                    ]
                },
                {
                    text: 'Jobs',
                    collapsed: true,
                    items: [
                        {
                            text: 'Changing a person\'s role/job',
                            link: '/business/guide/jobs/changing-a-role'
                        },
                        {
                            text: 'Preparing a job to publish',
                            link: '/business/guide/jobs/preparing-a-job-ready-publish'
                        },
                    ]
                },
                {
                    text: 'Pre-employment',
                    collapsed: true,
                    items: [
                        {
                            text: 'Google forms',
                            link: '/business/guide/pre-employment/googleforms'
                        },
                    ]
                },
                {
                    text: 'Know Your Workforce',
                    collapsed: true,
                    items: [
                        {
                            text: 'KYW (Know Your Workforce)',
                            link: '/business/guide/kyw/kyw'
                        },
                        {
                            text: 'KYE (Know Your Employee)',
                            link: '/business/guide/kyw/kye'
                        },
                        {
                            text: 'KYE vs KYW',
                            link: '/business/guide/kyw/kye-vs-kyw'
                        },
                    ]
                },
                {
                    text: 'Bank account numbers (NZ)',
                    link: '/business/guide/bank-account'
                },
                {
                    text: 'Employer kiwiSaver subsidy rates (effective 1 April 2026)',
                    link: '/business/guide/kiwisaver-subsidy-rates'
                },
            ]
        },
        {
            text: 'Opportunity',
            collapsed: false,
            items: [
                {
                    text: 'Create',
                    link: '/business/article/opportunity-create',
                    collapsed: false,
                    items: [
                        { text: 'Status', link: '/business/article/opportunity-status' },
                        { text: 'Opportunity controls', link: '/business/article/opportunity-controls' },
                    ]
                },
                { text: 'Duplicate', link: '/business/article/opportunity-duplicate' },
                { text: 'Preview', link: '/business/article/opportunity-preview' },
                { text: 'Publish', link: '/business/article/preparing-a-job-ready-publish' },
                { text: 'Archive and restore', link: '/business/article/archiving-and-restoring' },
            ],
        },
        {
            text: 'Applications',
            collapsed: false,
            items: [
                { text: 'Change status', link: '/business/article/changing-application-status' },
                { text: 'Bulk change status', link: '/business/article/bulk-status-change' },
                { text: 'Invites', link: '/business/article/opportunity-send-invite' },
                { text: 'Provisional user', link: '/business/article/provisional-user' },
                {
                    text: 'Provisional user with shared email',
                    link: '/business/article/provisional-user-with-shared-email'
                },
                {
                    text: 'Change pay rates for application',
                    link: '/business/article/changing-pay-rates-for-applications'
                },
                {
                    text: 'Add individual employment conditions',
                    link: '/business/article/creating-individual-employment-conditions'
                },
                {
                    text: 'Check Configuration',
                    link: '/business/article/checking-application-configuration'
                },
                {
                    text: 'Status messages',
                    link: '/business/article/status-message'
                },
                {
                    text: 'Search for applications',
                    link: '/business/article/searching-for-people'
                },
                { text: 'Employment Stats', link: '/business/article/employment-stats' },
                {
                    text: 'Contracts and personal details',
                    link: '/business/article/contract-and-personal-details'
                },
                {
                    text: 'Export application details',
                    link: '/business/article/export'
                },
                {
                    text: 'Open and edit CSV files safely',
                    link: '/business/article/open-edit-csv-without-changing-identifiers'
                },
                { text: 'Archive and restore', link: '/business/article/archiving-and-restoring' },
            ],
        },
        {
            text: 'Workflows',
            collapsed: false,
            items: [
                { text: 'Workflow builder', link: '/business/workflows/workflow-builder' },
                { text: 'Reviewing workflow contents', link: '/business/workflows/reviewing-workflow-contents' },
                { text: 'Previewing workflows', link: '/business/workflows/previewing-workflows' },
                { text: 'Updating workflows', link: '/business/workflows/updating-workflows' },
                { text: 'Progressions', link: '/business/about-picmi/understanding-progressions' },
                { text: 'Workflow Progression Explorer', link: '/business/workflows/workflow-progression-explorer' },
                { text: 'Adding questions', link: '/business/workflows/questions' },
                { text: 'Choosing the right question type', link: '/business/workflows/question-types' },
                { text: 'File, finance, and table questions', link: '/business/workflows/question-profiles' },
                { text: 'Adding library items', link: '/business/workflows/adding-library-items' },
                { text: 'Creating and editing library items', link: '/business/workflows/editing-library-items' },
                { text: 'Managing duplicate questions', link: '/business/workflows/managing-duplicate-questions' },
                { text: 'Adding content blocks', link: '/business/workflows/content-blocks' },
                { text: 'Removing from workflows', link: '/business/workflows/removing-from-workflows' },
                { text: 'Validating workflows', link: '/business/workflows/validating-workflows' },
                { text: 'Create and manage Values', link: '/business/workflows/values' },
                { text: 'Insert inline values', link: '/business/workflows/inline-values' },
                { text: 'Copy a workflow', link: '/business/workflows/copying-workflows' },
                {
                    text: 'Documents', collapsed: false, items: [
                        { text: 'Linked files', link: '/business/workflows/linked-files' },
                        { text: 'Linked videos', link: '/business/workflows/linked-videos' },
                    ]
                },
                {
                    text: 'Work status', items: [
                        { text: 'Question options', link: '/business/workflows/questions-work-status' },
                        { text: 'Right to work', link: '/business/workflows/right-to-work' },
                        {
                            text: 'Storing biometric data from documents',
                            link: '/business/about-picmi/storing-biometric-data'
                        },
                    ]
                },
                { text: 'Updates CheatSheet', link: '/business/workflows/workflows-cheatsheet' },
            ],
        },
        {
            text: 'Contract Templates',
            collapsed: true,
            items: [
                { text: 'Create', link: '/business/article/creating-a-contract-template' },
                { text: 'Search', link: '/business/article/search-contract-templates' },
                { text: 'Preview/edit', link: '/business/article/preview-and-edit-a-contract-template' },
                { text: 'Insert fields', link: '/business/article/insert-fields-in-a-contract-template' },
                {
                    text: 'Field chip filters',
                    link: '/business/article/filter-fields-by-group-label-in-a-contract-template'
                },
                {
                    text: 'Locate and remove fields',
                    link: '/business/article/navigate-inserted-fields-in-a-contract-template'
                },
                { text: 'Duplicate', link: '/business/article/duplicate-a-contract-template' },
                { text: 'Print', link: '/business/article/print-a-contract-template' },
            ],
        },
        {
            text: 'Integrations',
            collapsed: true,
            items: [
                { text: 'Use PICMI with an agent', link: '/business/integrations/using-picmi-with-an-agent' },
                { text: 'API authentication and planning', link: '/business/integrations/api-authentication' },
                { text: 'Setting up', link: '/business/integrations/setting-up-integrations' },
                {
                    text: 'Types', link: '/business/integrations/integrations',
                    collapsed: true,
                    items: [
                        {
                            text: "API", collapsed: true, items: [
                                {
                                    text: 'CheckWorkRights',
                                    link: '/business/integrations/check-work-rights'
                                },

                                {
                                    text: 'Dataphyll',
                                    link: '/business/integrations/dataphyll'
                                },
                                {
                                    text: 'EmploymentHero',
                                    link: '/business/integrations/employment-hero'
                                },
                                {
                                    text: 'Hectre',
                                    link: '/business/integrations/hectre'
                                },
                                {
                                    text: 'iPayroll',
                                    link: '/business/integrations/ipayroll'
                                },
                                {
                                    text: 'PayHero',
                                    link: '/business/integrations/payhero'
                                },

                                {
                                    text: 'SmoothPay',
                                    link: '/business/integrations/smooth-pay'
                                },
                                {
                                    text: 'Tātou',
                                    link: '/business/integrations/tatou'
                                },
                                {
                                    text: 'Xero',
                                    link: '/business/integrations/xero'
                                },
                            ]
                        },
                        {
                            text: "CSV", collapsed: true, items: [
                                {
                                    text: 'AgriSmart',
                                    link: '/business/integrations/agrismart'
                                },
                                {
                                    text: 'Crystal',
                                    link: '/business/integrations/crystal'
                                },
                                {
                                    text: 'Hectre',
                                    link: '/business/integrations/hectre'
                                },
                                {
                                    text: 'KeyLink',
                                    link: '/business/integrations/keylink'
                                },
                                {
                                    text: 'MYOB IMS',
                                    link: '/business/integrations/myob-ims'
                                },
                                {
                                    text: 'PackManager',
                                    link: '/business/integrations/packmanager'
                                },
                                {
                                    text: 'PaySauce',
                                    link: '/business/integrations/paysauce'
                                },
                                {
                                    text: 'Smartly',
                                    link: '/business/integrations/smartly'
                                },
                                {
                                    text: 'SnapGrow',
                                    link: '/business/integrations/snapgrow'
                                },
                            ]
                        },


                    ]
                },
                { text: 'Download reports', link: '/business/integrations/download-reports' },
                { text: 'Events', link: '/business/integrations/integration-events' },
                { text: 'External Identifiers', link: '/business/integrations/external-identifiers' },
            ],
        },
        {
            text: 'Users',
            collapsed: true,
            items: [
                {
                    text: 'Add or remove',
                    link: '/business/article/creating-business-users',
                },
            ],
        },
    ]
}
