# 🇨🇭 Edit your group's page

The [Groups page](../groups.md) of the SwissCHI website is put together from many small files, one for each research group. You can change your group's file yourself, in your web browser. You need no programming knowledge and nothing to install.

Your change does not appear on the website at once. You propose it, a SwissCHI board member checks it, and then it goes online. You cannot break the website by trying.

🇨🇭 **You need** a free GitHub account. If you do not have one, [sign up](https://github.com/signup) first.

🇨🇭 **Contents**

- 🇨🇭 [Change your group's entry](#-change-your-groups-entry)
- 🇨🇭 [Add a new group](#-add-a-new-group)
- 🇨🇭 [How to write the text](#-how-to-write-the-text)
- 🇨🇭 [If something goes wrong](#-if-something-goes-wrong)

## 🇨🇭 Change your group's entry

1. 🇨🇭 **Open your file.** On the Groups page of the website, find your group and click **Edit this page** next to its name. Sign in to GitHub if it asks you to.

2. 🇨🇭 **Make your own copy.** The first time, GitHub says that you need to fork this repository to propose changes. A *fork* is your own copy of the website's files. Click **Fork this repository**.

3. 🇨🇭 **Edit the text.** You now see your group's file. It looks like this:

   ```
   ---
   title: "MMI Group"
   institution: "University of Basel"
   ---

   Human-Machine Interaction at the Department of Psychology of the University of Basel, Basel (Klaus Opwis and others)  
   <https://www.mmi-basel.ch/en/>
   ```

   Between the two `---` lines are the group's name and its institution. Below them is the text that people read. Click **Preview** to check how your text looks.

4. 🇨🇭 **Save your change.** Click **Commit changes…** at the top right. A *commit* is a saved change. In the first field, say what you changed, for example "Update the link of the MMI Group". Then click **Propose changes**.

5. 🇨🇭 **Send it to the board.** GitHub shows a comparison of the old text (red) and your new text (green). Click **Create pull request**. A *pull request* asks us to take over your change. Add a comment if you want to explain something, then click **Create pull request** once more.

🇨🇭 **That is all.** A board member reads your request. If they have a question, they write it below your request and GitHub sends you an email. After they accept it, the website updates itself within a few minutes.

## 🇨🇭 Add a new group

1. Open the [`_groups` folder](../_groups). Check that your group is not there yet.

2. Click **Add file**, then **Create new file**. If GitHub asks you to fork the repository, click **Fork this repository**. (The link **Add your group** at the bottom of the Groups page also brings you here.)

3. Name the file after your institution and group, in lowercase letters, with hyphens instead of spaces, and with `.md` at the end. For example: `basel-mmi-group.md`

4. Copy this into the file and replace the text with your own:

   ```
   ---
   title: "Name of your group"
   institution: "Name of your institution"
   ---

   What the group works on (names of people and others)

   <https://www.example.org/>
   ```

5. Write the institution **exactly** as it appears on the Groups page, so that your group is listed together with the others there. If your institution is not on the page yet, write its name as you want it to appear. It gets its own section automatically.

6. Continue with steps 4 and 5 of [Change your group's entry](#-change-your-groups-entry).

## 🇨🇭 How to write the text

| You want | You type |
| --- | --- |
| A new paragraph | Leave an empty line between the paragraphs |
| A web address that people can click | `<https://www.example.org/>` |
| A word that people can click | `[our website](https://www.example.org/)` |
| Bold text | `**bold**` |
| A list | Start each line with `- ` |

Keep the quotation marks around the title and the institution. If the name itself contains quotation marks, use ‘single’ ones.

## 🇨🇭 If something goes wrong

- 🇨🇭 **You made a mistake in a request you already sent.** Open your pull request, click **Files changed**, then the **…** menu of the file and **Edit file**. Your correction is added to the same request.
- 🇨🇭 **You no longer want the change.** Open your pull request and click **Close pull request** at the bottom.
- 🇨🇭 **Your change was accepted but you do not see it.** Wait ten minutes and reload the page.
- 🇨🇭 **You are stuck, or you prefer not to use GitHub.** Send the text by email to [florian.mathis@fhgr.ch](mailto:florian.mathis@fhgr.ch), as before.
