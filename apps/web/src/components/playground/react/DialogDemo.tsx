import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DemoWrapper } from "./shared/DemoWrapper";
import {
  reactDialog,
  reactDialogCancelButton,
  reactDialogNameField,
  reactDialogSubmitButton,
  reactDialogTrigger,
  reactDialogUsernameField,
} from "@/context/playground/dialog.mi";

export function DialogDemo() {
  return (
    <DemoWrapper>
      <div id={reactDialog.key} data-description={reactDialog.description}>
        <Dialog>
          <form>
            <div
              id={reactDialogTrigger.key}
              data-description={reactDialogTrigger.description}
            >
              <DialogTrigger
                render={<Button variant="outline">Open Dialog</Button>}
              />
            </div>
            <DialogContent className="sm:max-w-sm">
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>
                  Make changes to your profile here. Click save when you&apos;re
                  done.
                </DialogDescription>
              </DialogHeader>
              <FieldGroup>
                <Field>
                  <Label htmlFor="name-1">Name</Label>
                  <div
                    id={reactDialogNameField.key}
                    data-description={reactDialogNameField.description}
                  >
                    <Input
                      id="name-1"
                      name="name"
                      defaultValue="Pedro Duarte"
                    />
                  </div>
                </Field>
                <Field>
                  <Label htmlFor="username-1">Username</Label>
                  <div
                    id={reactDialogUsernameField.key}
                    data-description={reactDialogUsernameField.description}
                  >
                    <Input
                      id="username-1"
                      name="username"
                      defaultValue="@peduarte"
                    />
                  </div>
                </Field>
              </FieldGroup>
              <DialogFooter>
                <div
                  id={reactDialogCancelButton.key}
                  data-description={reactDialogCancelButton.description}
                >
                  <DialogClose
                    render={<Button variant="outline">Cancel</Button>}
                  />
                </div>
                <div
                  id={reactDialogSubmitButton.key}
                  data-description={reactDialogSubmitButton.description}
                >
                  <Button type="submit">Save changes</Button>
                </div>
              </DialogFooter>
            </DialogContent>
          </form>
        </Dialog>
      </div>
    </DemoWrapper>
  );
}
