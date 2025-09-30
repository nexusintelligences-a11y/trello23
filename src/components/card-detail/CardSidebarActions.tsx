import { Card, Checklist, Attachment, CustomField } from '@/types/kanban';
import { User, Tag, CheckSquare, Calendar, Paperclip } from 'lucide-react';
import { Button } from '../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { defaultMembers, defaultLabels } from '@/data/mockData';
import { MemberAvatar } from '../card/MemberAvatar';
import { CardLabel } from '../card/CardLabel';
import { Calendar as CalendarComponent } from '../ui/calendar';
import { useState } from 'react';

interface CardSidebarActionsProps {
  card: Card;
  onUpdate: (card: Card) => void;
}

export const CardSidebarActions = ({ card, onUpdate }: CardSidebarActionsProps) => {
  const [labelsOpen, setLabelsOpen] = useState(false);
  const [membersOpen, setMembersOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [attachmentOpen, setAttachmentOpen] = useState(false);
  const [customFieldOpen, setCustomFieldOpen] = useState(false);

  const [checklistTitle, setChecklistTitle] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [fieldName, setFieldName] = useState('');
  const [fieldType, setFieldType] = useState<'text' | 'number' | 'date' | 'checkbox'>('text');

  const toggleLabel = (labelId: string) => {
    const label = defaultLabels.find((l) => l.id === labelId);
    if (!label) return;

    const hasLabel = card.labels.some((l) => l.id === labelId);
    const updatedLabels = hasLabel
      ? card.labels.filter((l) => l.id !== labelId)
      : [...card.labels, label];

    onUpdate({ ...card, labels: updatedLabels });
  };

  const toggleMember = (memberId: string) => {
    const member = defaultMembers.find((m) => m.id === memberId);
    if (!member) return;

    const hasMember = card.members.some((m) => m.id === memberId);
    const updatedMembers = hasMember
      ? card.members.filter((m) => m.id !== memberId)
      : [...card.members, member];

    onUpdate({ ...card, members: updatedMembers });
  };

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      onUpdate({ ...card, dueDate: date });
      setDateOpen(false);
    }
  };

  const addChecklist = () => {
    if (!checklistTitle.trim()) return;

    const newChecklist: Checklist = {
      id: `checklist-${Date.now()}`,
      title: checklistTitle,
      items: [],
    };

    onUpdate({ ...card, checklists: [...card.checklists, newChecklist] });
    setChecklistTitle('');
    setChecklistOpen(false);
  };

  const addAttachment = () => {
    if (!attachmentUrl.trim() || !attachmentName.trim()) return;

    const newAttachment: Attachment = {
      id: `attachment-${Date.now()}`,
      name: attachmentName,
      url: attachmentUrl,
      addedAt: new Date(),
    };

    onUpdate({ ...card, attachments: [...card.attachments, newAttachment] });
    setAttachmentUrl('');
    setAttachmentName('');
    setAttachmentOpen(false);
  };

  const addCustomField = () => {
    if (!fieldName.trim()) return;

    const newField: CustomField = {
      id: `field-${Date.now()}`,
      name: fieldName,
      value: '',
      type: fieldType,
    };

    onUpdate({ ...card, customFields: [...card.customFields, newField] });
    setFieldName('');
    setCustomFieldOpen(false);
  };

  return (
    <div>
      <h4 className="text-xs font-semibold text-muted-foreground mb-2 uppercase">
        Adicionar ao cartão
      </h4>
      <div className="space-y-1">
        <Popover open={membersOpen} onOpenChange={setMembersOpen}>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="sm" className="w-full justify-start">
              <User className="w-4 h-4 mr-2" />
              Membros
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <h3 className="font-semibold mb-3">Membros</h3>
            <div className="space-y-1">
              {defaultMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => toggleMember(member.id)}
                  className="w-full flex items-center gap-2 p-2 rounded hover:bg-secondary transition-colors"
                >
                  <MemberAvatar member={member} size="sm" />
                  <span className="text-sm">{member.name}</span>
                  {card.members.some((m) => m.id === member.id) && (
                    <span className="ml-auto text-xs">✓</span>
                  )}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <Popover open={labelsOpen} onOpenChange={setLabelsOpen}>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="sm" className="w-full justify-start">
              <Tag className="w-4 h-4 mr-2" />
              Etiquetas
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <h3 className="font-semibold mb-3">Etiquetas</h3>
            <div className="space-y-1">
              {defaultLabels.map((label) => (
                <button
                  key={label.id}
                  onClick={() => toggleLabel(label.id)}
                  className="w-full flex items-center gap-2 p-2 rounded hover:bg-secondary transition-colors"
                >
                  <CardLabel label={label} size="full" />
                  {card.labels.some((l) => l.id === label.id) && (
                    <span className="ml-auto text-xs">✓</span>
                  )}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <Popover open={checklistOpen} onOpenChange={setChecklistOpen}>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="sm" className="w-full justify-start">
              <CheckSquare className="w-4 h-4 mr-2" />
              Checklist
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <h3 className="font-semibold mb-3">Adicionar checklist</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Título
                </label>
                <Input
                  value={checklistTitle}
                  onChange={(e) => setChecklistTitle(e.target.value)}
                  placeholder="Checklist"
                  onKeyPress={(e) => e.key === 'Enter' && addChecklist()}
                />
              </div>
              <Button onClick={addChecklist} className="w-full">
                Adicionar
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        <Popover open={dateOpen} onOpenChange={setDateOpen}>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="sm" className="w-full justify-start">
              <Calendar className="w-4 h-4 mr-2" />
              Datas
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <CalendarComponent
              mode="single"
              selected={card.dueDate}
              onSelect={handleDateChange}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        <Popover open={attachmentOpen} onOpenChange={setAttachmentOpen}>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="sm" className="w-full justify-start">
              <Paperclip className="w-4 h-4 mr-2" />
              Anexo
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <h3 className="font-semibold mb-3">Adicionar anexo</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Nome do arquivo
                </label>
                <Input
                  value={attachmentName}
                  onChange={(e) => setAttachmentName(e.target.value)}
                  placeholder="documento.pdf"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  URL do arquivo
                </label>
                <Input
                  value={attachmentUrl}
                  onChange={(e) => setAttachmentUrl(e.target.value)}
                  placeholder="https://..."
                  onKeyPress={(e) => e.key === 'Enter' && addAttachment()}
                />
              </div>
              <Button onClick={addAttachment} className="w-full">
                Adicionar
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};
