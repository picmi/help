# Use PICMI with an agent

Use a dedicated PICMI agent credential to delegate work in one organisation. Keep your own sign-in details private.
Before sharing data with an agent, check that your organisation permits the task and the service you are using.

## Choose a credential

| Credential   | Where to create it                           | How it acts                                                                                   |
|------------  |--------------------                          |-------------                                                                                  |
| **Business** | **Setup** > **Agent credentials**            | Acts as the organisation's agent service account and uses that account's current permissions. |
| **Personal** | Your account menu > **My agent credentials** | Acts as you and uses your current permissions in the selected organisation.                   |

Sign in yourself to manage credentials. Access depends on your permission to manage the chosen credential type.

## Create a credential and open the starter prompt

::: instructions

1. In the intended organisation, open the credential page for the scope you chose.
2. Select **Create credential**, complete the form and select **Create**.
3. Copy the full credential when PICMI shows it and store it in an approved secret store. PICMI displays the secret
   when it issues the credential.
4. Select **Starter prompt**. Select **Copy** to use it in your approved agent, or choose **Open prompt in** to open a
   supported service. The prompt identifies the credential type and tells the agent how to find PICMI's API guide.
5. Provide the credential separately through your approved method or enter it yourself in **Sign in as agent**.
   For a read-only check, ask the agent to confirm the organisation name.

:::

## Choose how the agent connects

| Access method       | When to use it                                                                                                                                                                                                                                     |
|---------------      |----------------                                                                                                                                                                                                                                    |
| **Direct HTTP**     | The agent can make HTTP requests and has a supported credential. Start from the API root in the starter prompt and follow the `service-doc` link to `use-picmi`. The guide shows how to exchange the credential and use the API's links and forms. |
| **API form client** | Open the API resource URL in a JavaScript-enabled browser for an interactive sign-in or a rendered API form.                                                                                                                                       |
| **Main PICMI app**  | Use it for tasks that depend on workspace screens, such as **Employment** > **People** or the workflow builder. Select **Sign in as agent** and confirm **AGENT SESSION** in the business toolbar.                                                 |

Both browser clients use the same server API. The app's screens can combine multiple resources. The API form
client displays the links and forms for the resource you opened.

An agent credential applies to supported resources in its organisation's API namespace. Some linked application
steps, documents and disclosures are outside that namespace. An authorised person can open those resources in
their own signed-in session.

## Replace, revoke or restore access

::: instructions

1. Open the credential page and find the credential.
2. Choose **Replace key** to issue a new secret, or **Revoke** to stop access. Confirm the action in PICMI.
3. If you need to re-enable a revoked credential that has yet to expire, choose **Restore** where available.

:::

After replacing a key, update the credential in the approved location used by the agent.
