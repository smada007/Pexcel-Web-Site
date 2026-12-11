import React, { useState } from "react"
import { CheckCircle, XCircle } from "lucide-react"
import emailjs from "@emailjs/browser"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import ScrollToTop from "../components/ScrollToTop"

// Same EmailJS service and template as the Contact page, so no extra setup is needed.
// The request arrives as a normal contact email with the subject "UAT Template request - <name>".
const EMAILJS_SERVICE_ID = "service_szdcq4g"
const EMAILJS_TEMPLATE_ID = "template_o1lt0jp"
const EMAILJS_PUBLIC_KEY = "trrGwiE-BtNbTYpfR"

const INTEREST_OPTIONS = [
  "Just the template for now",
  "Help setting it up for my project",
  "Working together to improve the template",
  "Project or test management support",
]

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  role: "",
  project: "",
  testers: "",
  currentTools: "",
  automate: "",
  sharepoint: "",
  interests: [],
  comments: "",
  consent: false,
  website: "", // spam trap - hidden from people
}

const inputClass =
  "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"

export default function UATTemplate() {
  const [form, setForm] = useState(emptyForm)
  const [isSending, setIsSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [sendError, setSendError] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === "checkbox" ? checked : value })
  }

  const toggleInterest = (option) => {
    const has = form.interests.includes(option)
    setForm({
      ...form,
      interests: has
        ? form.interests.filter((o) => o !== option)
        : [...form.interests, option],
    })
  }

  const scrollToForm = () => {
    const el = document.getElementById("request")
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.website) {
      setSent(true) // a bot filled the hidden field: pretend it worked
      return
    }
    setIsSending(true)
    setSendError(false)

    const message = [
      "UAT TEMPLATE REQUEST (from the website)",
      "",
      `Role: ${form.role || "-"}`,
      `Organisation: ${form.company || "-"}`,
      `Number of testers: ${form.testers || "-"}`,
      `Currently tracks testing with: ${form.currentTools || "-"}`,
      `Sees an Automate tab in Excel: ${form.automate || "-"}`,
      `Can store the workbook in SharePoint/OneDrive: ${form.sharepoint || "-"}`,
      `Interested in: ${form.interests.length ? form.interests.join("; ") : "-"}`,
      "",
      "Project summary:",
      form.project,
      "",
      "Other comments:",
      form.comments || "-",
    ].join("\n")

    const params = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: form.company,
      subject: `UAT Template request - ${form.name}`,
      message,
    }

    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params, EMAILJS_PUBLIC_KEY)
      .then(() => {
        setIsSending(false)
        setSent(true)
        setForm(emptyForm)
      })
      .catch((error) => {
        console.error("EmailJS Error:", error)
        setIsSending(false)
        setSendError(true)
      })
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollToTop />
      <Navbar />

      {/* Hero */}
      <section className="bg-primary text-white">
        <div className="max-w-5xl mx-auto px-4 py-12 md:py-16">
          <p className="text-sm uppercase tracking-wider text-white/70 mb-2">
            Pexcel UAT Template for Excel
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Run user acceptance testing properly, without Jira or Azure DevOps
          </h1>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-3xl">
            An Excel workbook, with three small automation scripts, that gives
            your business testers a simple place to record their tests and gives
            you the evidence, defect tracking and sign-off your organisation
            expects.
          </p>
          <button
            onClick={scrollToForm}
            className="mt-8 bg-white text-primary font-bold py-3 px-8 rounded-lg hover:bg-highlight transition duration-300"
          >
            Request the template
          </button>
          <p className="text-sm text-white/80 mt-3">
            Free to use inside your organisation.
          </p>
        </div>
      </section>

      {/* Why it exists */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-text mb-6">
            Why this template exists
          </h2>
          <div className="space-y-4 text-gray-800 leading-relaxed max-w-3xl">
            <p>
              Not every project needs a full test management platform. On many
              projects, especially business system changes, finance and payroll
              upgrades, and smaller implementations, Jira or Azure DevOps is
              more than the job needs. The people doing the testing are
              subject matter experts from the business, not testers. They know
              the process inside out, but a developer tool with workflows,
              boards and ticket fields gets in their way.
            </p>
            <p>
              The organisation still needs the same assurance, though: proof of
              what was tested, by whom, at which stage, with what result;
              defects that are tracked through to closure; and a clear
              sign-off. That usually ends up in a mix of Word documents,
              screenshots in email and a spreadsheet someone keeps by hand.
            </p>
            <p>
              This template sits in between. Testers work in Excel, which they
              already know. The test lead or project manager gets a structured,
              auditable record and a live summary, without building one from
              scratch for every project.
            </p>
          </div>
        </div>
      </section>

      {/* What's inside */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-text mb-6">
            What&apos;s inside
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card title="One list of scenarios">
              One row for each thing to test: area, scenario, expected outcome,
              priority and who tests it at each stage. A single click gives each
              scenario its own ID and its own tab.
            </Card>
            <Card title="Three test phases on one page">
              Solution verification (SVT), user acceptance (UAT) and production
              verification (PVT) are recorded side by side on the same steps,
              so you can see how each scenario progressed. The phase names can
              be changed to suit your project.
            </Card>
            <Card title="Evidence where it belongs">
              Each phase has its own evidence area on the scenario tab for
              screenshots. The check script flags any scenario marked Pass with
              no evidence, before an auditor does.
            </Card>
            <Card title="Simple defect management">
              One defects log linked to the scenarios. Pick the scenario and
              phase, describe the problem, and the defect shows on the scenario
              tab automatically. Severity and status are tracked through to
              closure.
            </Card>
            <Card title="A summary that builds itself">
              Progress by phase, by area and by tester; percentage complete and
              passed; and open defects by severity. Nothing to type: it is ready
              for your status meeting.
            </Card>
            <Card title="Sign-off built in">
              A sign-off section for each phase records who signed off, when,
              the outcome and any comments, in the same file as the evidence
              behind it.
            </Card>
          </div>
        </div>
      </section>

      {/* Scripts */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-text mb-6">
            Three scripts do the admin
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card title="Create scripts">
              Gives new scenarios an ID and their own tab, keeps the list sorted
              by area and keeps the lists of areas and testers up to date. Safe
              to click at any time.
            </Card>
            <Card title="Check">
              Lists anything that needs attention, such as a Pass with no
              screenshot, a Fail with no defect logged, or a defect missing its
              severity, with a link straight to each one.
            </Card>
            <Card title="Lead menu">
              Tools for the test lead: renumber, rebuild, retire or reinstate a
              scenario, sort tabs, and reset to a blank template for the next
              project. Every change is logged.
            </Card>
          </div>
        </div>
      </section>

      {/* What you need */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-text mb-6">
            What you need
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-2xl shadow-md p-6">
              <ul className="text-sm text-gray-800 space-y-3">
                <li>
                  <span className="font-semibold">Microsoft 365 for work.</span>{" "}
                  A business or education licence. Personal and family plans
                  aren&apos;t supported.
                </li>
                <li>
                  <span className="font-semibold">The workbook in SharePoint or OneDrive.</span>{" "}
                  It needs to be saved in your organisation&apos;s SharePoint or
                  OneDrive for Business, not on a local or network drive, so
                  the team can work in it together and the scripts can run.
                </li>
                <li>
                  <span className="font-semibold">A recent version of Excel.</span>{" "}
                  Excel on the web, Excel for Windows (version 2210 or later)
                  or Excel for Mac.
                </li>
                <li>
                  <span className="font-semibold">Office Scripts left on.</span>{" "}
                  They&apos;re on by default, but your IT administrator can turn
                  them off. Quick check: if you can see an{" "}
                  <span className="font-semibold">Automate</span> tab in Excel,
                  you&apos;re ready.
                </li>
              </ul>
              <p className="text-sm text-gray-600 mt-4">
                Testers only type into the workbook. Running the scripts is
                mainly the test lead&apos;s job.
              </p>
            </div>

            <div className="bg-highlight/30 border border-highlight rounded-2xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-text mb-2">
                Macros blocked in your organisation? This still works.
              </h3>
              <p className="text-sm text-gray-800 leading-relaxed">
                Many organisations block Excel macros for security reasons.
                This template doesn&apos;t use macros (VBA). It is an ordinary
                .xlsx workbook, and its automation uses Office Scripts,
                Microsoft&apos;s newer and more locked-down way to automate
                Excel. Excel&apos;s macro settings apply only to VBA, so
                blocking macros doesn&apos;t stop the scripts.
              </p>
              <p className="text-sm text-gray-800 leading-relaxed mt-3">
                Office Scripts can only read and change the workbook they run
                in. They can&apos;t reach your computer, files or network, and
                they can only be shared inside your organisation. They have
                their own setting, which your IT administrator controls
                separately from macros.
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-6 max-w-3xl">
            Not sure about your setup? Tell us in the form below. We&apos;ll
            check it with you before sending anything.
          </p>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-text mb-6">
            Is it right for you?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-text mb-3">
                A good fit when
              </h3>
              <ul className="text-sm text-gray-800 space-y-2">
                <li>• Your testers are business users, not professional testers</li>
                <li>• You need evidence of testing and sign-off for governance or audit</li>
                <li>• The project is too small to justify licences and setup for a test tool</li>
                <li>• Project or test managers want a clear view of progress without chasing people</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-text mb-3">
                Probably not the right tool when
              </h3>
              <ul className="text-sm text-gray-800 space-y-2">
                <li>• Your development team already manages testing in Jira or Azure DevOps</li>
                <li>• You run large programmes with many parallel releases</li>
                <li>• You need automated regression testing</li>
              </ul>
              <p className="text-sm text-gray-600 mt-3">
                If you&apos;re not sure, tell us about your project below and
                we&apos;ll give you an honest view.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to get it */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-text mb-6">
            How to get it
          </h2>
          <ol className="list-decimal list-inside space-y-3 text-gray-800 max-w-3xl">
            <li>
              <span className="font-semibold">Tell us about your project</span>{" "}
              using the form below.
            </li>
            <li>
              <span className="font-semibold">We get in touch</span> to make sure
              the template suits your situation.
            </li>
            <li>
              <span className="font-semibold">You receive the template</span>{" "}
              with installation and usage instructions, so your team gets value
              from it from the first day of testing.
            </li>
          </ol>
          <p className="text-sm text-gray-600 mt-6 max-w-3xl">
            We share the template this way rather than as a straight download
            because a short conversation at the start makes the difference
            between a spreadsheet that gets used and one that gets abandoned.
            Feedback from people using it also shapes the next version.
          </p>
          <div className="bg-gray-50 rounded-2xl shadow-md p-6 mt-6 max-w-3xl">
            <h3 className="text-lg font-semibold text-text mb-2">Licence</h3>
            <p className="text-sm text-gray-800 leading-relaxed">
              The template is free to use, and to adapt, inside your own
              organisation. Please don&apos;t sell it, or include it in a
              product or paid service for other organisations. It is provided
              as is, without warranty: check that it suits your project before
              you rely on it.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="request" className="py-16 bg-secondary">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl text-center font-bold text-text mb-3">
            Request the UAT template
          </h2>
          <p className="text-center text-gray-700 mb-10">
            Tell us a little about your project and we&apos;ll be in touch.
          </p>

          {sendError && (
            <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg flex items-center gap-2 mb-4">
              <XCircle size={24} />
              <span>
                Sorry, that didn&apos;t send. Please try again, or use the
                Contact page.
              </span>
            </div>
          )}

          {sent ? (
            <div className="bg-green-100 border border-green-200 text-green-800 p-6 rounded-lg text-center">
              <CheckCircle size={48} className="mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Thank you!</h3>
              <p>
                We&apos;ve received your request and will be in touch shortly
                with the template and how to set it up.
              </p>
            </div>
          ) : (
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Field label="Full name*" id="name">
                    <input id="name" name="name" type="text" value={form.name}
                      onChange={handleChange} className={inputClass} required />
                  </Field>
                  <Field label="Email address*" id="email">
                    <input id="email" name="email" type="email" value={form.email}
                      onChange={handleChange} className={inputClass} required />
                  </Field>
                  <Field label="Phone number" id="phone">
                    <input id="phone" name="phone" type="tel" value={form.phone}
                      onChange={handleChange} className={inputClass} />
                  </Field>
                  <Field label="Organisation" id="company">
                    <input id="company" name="company" type="text" value={form.company}
                      onChange={handleChange} className={inputClass} />
                  </Field>
                  <Field label="Your role" id="role">
                    <input id="role" name="role" type="text" value={form.role}
                      onChange={handleChange} className={inputClass}
                      placeholder="e.g. Project manager, test lead" />
                  </Field>
                  <Field label="Roughly how many testers?" id="testers">
                    <select id="testers" name="testers" value={form.testers}
                      onChange={handleChange} className={inputClass}>
                      <option value="">Select…</option>
                      <option>1–5</option>
                      <option>6–15</option>
                      <option>16–40</option>
                      <option>More than 40</option>
                      <option>Not sure yet</option>
                    </select>
                  </Field>
                  <Field label="How do you track testing today?" id="currentTools">
                    <select id="currentTools" name="currentTools" value={form.currentTools}
                      onChange={handleChange} className={inputClass}>
                      <option value="">Select…</option>
                      <option>Excel or Word documents</option>
                      <option>Jira</option>
                      <option>Azure DevOps</option>
                      <option>Another test tool</option>
                      <option>Nothing formal yet</option>
                    </select>
                  </Field>
                  <Field label="Can you see an Automate tab in Excel?" id="automate">
                    <select id="automate" name="automate" value={form.automate}
                      onChange={handleChange} className={inputClass}>
                      <option value="">Select…</option>
                      <option>Yes</option>
                      <option>No</option>
                      <option>Not sure</option>
                    </select>
                  </Field>
                  <Field label="Can you keep the workbook in SharePoint or OneDrive?" id="sharepoint">
                    <select id="sharepoint" name="sharepoint" value={form.sharepoint}
                      onChange={handleChange} className={inputClass}>
                      <option value="">Select…</option>
                      <option>Yes</option>
                      <option>No</option>
                      <option>Not sure</option>
                    </select>
                  </Field>
                </div>

                <Field label="Summary of your project*" id="project">
                  <textarea id="project" name="project" rows="5" value={form.project}
                    onChange={handleChange} className={inputClass} required
                    placeholder="What system or change is being tested, roughly when, and who will be testing" />
                </Field>

                <fieldset>
                  <legend className="block text-gray-700 mb-2">
                    What are you interested in? (tick any)
                  </legend>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {INTEREST_OPTIONS.map((option) => (
                      <label key={option} className="flex items-start gap-2 text-gray-800">
                        <input
                          type="checkbox"
                          className="mt-1 accent-primary"
                          checked={form.interests.includes(option)}
                          onChange={() => toggleInterest(option)}
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field label="Anything else you'd like us to know?" id="comments">
                  <textarea id="comments" name="comments" rows="3" value={form.comments}
                    onChange={handleChange} className={inputClass} />
                </Field>

                <label className="flex items-start gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={handleChange}
                    className="mt-1 accent-primary"
                    required
                  />
                  <span>
                    I agree to Pexcel contacting me about the template. My
                    details won&apos;t be shared with anyone else.*
                  </span>
                </label>

                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-600">* Required</p>
                  <button
                    type="submit"
                    disabled={isSending}
                    className={`font-bold py-3 px-8 rounded-lg transition duration-300 ${
                      isSending
                        ? "bg-gray-400 text-white cursor-not-allowed"
                        : "bg-primary text-white hover:bg-purple-900"
                    }`}
                  >
                    {isSending ? "Sending…" : "Request the template"}
                  </button>
                </div>
                {/* spam trap: hidden from people, bots tend to fill it */}
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  tabIndex="-1"
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
              </form>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

function Card({ title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-text mb-2">{title}</h3>
      <p className="text-sm text-gray-800 leading-relaxed">{children}</p>
    </div>
  )
}

function Field({ label, id, children }) {
  return (
    <div>
      <label className="block text-gray-700 mb-2" htmlFor={id}>
        {label}
      </label>
      {children}
    </div>
  )
}
