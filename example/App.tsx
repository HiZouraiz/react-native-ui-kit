import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, SafeAreaView } from 'react-native';
import {
  ThemeProvider,
  useTheme,
  Button,
  TextInput,
  Card,
  Avatar,
  Badge,
  Modal,
  ToastProvider,
  useToast,
  Skeleton,
  SearchBar,
  Chip,
  Divider,
  EmptyState,
  Header,
  ListItem,
  ProgressBar,
  Checkbox,
  RadioGroup,
  OTPInput,
  ActionSheet,
} from '../components';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const { colors } = useTheme();
  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
      {children}
    </View>
  );
};

const DemoContent: React.FC = () => {
  const { colors, isDark, setTheme } = useTheme();
  const { show } = useToast();

  const [inputValue, setInputValue] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [actionSheetVisible, setActionSheetVisible] = useState(false);
  const [checked, setChecked] = useState(false);
  const [radioValue, setRadioValue] = useState('option1');
  const [chipSelected, setChipSelected] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <Header
        title="UI Kit Demo"
        rightActions={
          <Button variant="ghost" size="sm" onPress={() => setTheme(isDark ? 'light' : 'dark')}>
            {isDark ? 'Light' : 'Dark'}
          </Button>
        }
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Section title="Button">
          <View style={styles.row}>
            <Button variant="primary" size="sm" onPress={() => show('Primary pressed!', 'info')}>Primary</Button>
            <Button variant="secondary" size="md" onPress={() => {}}>Secondary</Button>
            <Button variant="outline" size="md" onPress={() => {}}>Outline</Button>
          </View>
          <View style={styles.row}>
            <Button variant="ghost" onPress={() => {}}>Ghost</Button>
            <Button loading onPress={() => {}}>Loading</Button>
            <Button disabled onPress={() => {}}>Disabled</Button>
          </View>
        </Section>

        <Section title="TextInput">
          <TextInput
            label="Email"
            placeholder="you@example.com"
            value={inputValue}
            onChangeText={setInputValue}
            helperText="We will never share your email."
          />
          <TextInput
            label="Password"
            placeholder="Enter password"
            secureTextEntry
            showSecureToggle
            value=""
            onChangeText={() => {}}
          />
          <TextInput
            label="Bio"
            placeholder="Tell us about yourself"
            multiline
            maxCharacters={200}
            value=""
            onChangeText={() => {}}
          />
        </Section>

        <Section title="Card">
          <Card variant="elevated">
            <Text style={{ color: colors.text, fontSize: 16, fontWeight: '600' }}>Elevated Card</Text>
            <Text style={{ color: colors.textSecondary, marginTop: 4 }}>
              This is a card with elevated styling and shadow.
            </Text>
          </Card>
          <View style={{ height: 12 }} />
          <Card variant="outlined" onPress={() => show('Card tapped!', 'info')}>
            <Text style={{ color: colors.text }}>Outlined &amp; pressable card</Text>
          </Card>
        </Section>

        <Section title="Avatar">
          <View style={styles.row}>
            <Avatar size="xs" name="John Doe" />
            <Avatar size="sm" name="Jane Smith" statusColor="#10B981" />
            <Avatar size="md" name="Zouraiz Khan" />
            <Avatar size="lg" uri="https://i.pravatar.cc/96" statusColor="#10B981" />
            <Avatar size="xl" name="XL" />
          </View>
        </Section>

        <Section title="Badge">
          <View style={styles.row}>
            <Badge variant="count" value={5}>
              <View style={[styles.badgeBox, { backgroundColor: colors.surface }]} />
            </Badge>
            <Badge variant="count" value={120} color="warning">
              <View style={[styles.badgeBox, { backgroundColor: colors.surface }]} />
            </Badge>
            <Badge variant="dot" color="success">
              <View style={[styles.badgeBox, { backgroundColor: colors.surface }]} />
            </Badge>
          </View>
        </Section>

        <Section title="SearchBar">
          <SearchBar value={searchValue} onChangeText={setSearchValue} placeholder="Search components..." />
        </Section>

        <Section title="Chip">
          <View style={styles.row}>
            <Chip label="React Native" selected={chipSelected} onPress={() => setChipSelected(!chipSelected)} />
            <Chip label="TypeScript" selected onDelete={() => show('Deleted!', 'warning')} />
            <Chip label="Expo" color="#000020" />
          </View>
        </Section>

        <Section title="Divider">
          <Divider />
          <View style={{ height: 12 }} />
          <Divider label="OR" />
          <View style={{ height: 12 }} />
          <Divider lineStyle="dashed" />
        </Section>

        <Section title="ProgressBar">
          <ProgressBar value={0.65} />
          <View style={{ height: 12 }} />
          <ProgressBar indeterminate height={4} />
        </Section>

        <Section title="Checkbox">
          <Checkbox checked={checked} onChange={setChecked} label="Accept terms and conditions" />
          <Checkbox checked indeterminate onChange={() => {}} label="Indeterminate state" />
        </Section>

        <Section title="RadioButton">
          <RadioGroup
            options={[
              { label: 'Option A', value: 'option1' },
              { label: 'Option B', value: 'option2' },
              { label: 'Option C', value: 'option3' },
            ]}
            selectedValue={radioValue}
            onChange={setRadioValue}
          />
        </Section>

        <Section title="ListItem">
          <ListItem
            title="Settings"
            subtitle="Manage your preferences"
            onPress={() => show('Navigating to settings', 'info')}
          />
          <ListItem
            title="Notifications"
            subtitle="3 unread"
            rightElement={<Badge variant="count" value={3} />}
            onPress={() => {}}
          />
        </Section>

        <Section title="OTP Input">
          <OTPInput length={4} onComplete={(code) => show(`OTP: ${code}`, 'success')} />
        </Section>

        <Section title="Skeleton">
          <Skeleton variant="list" count={2} />
          <View style={{ height: 12 }} />
          <Skeleton variant="card" />
        </Section>

        <Section title="EmptyState">
          <EmptyState
            title="No results found"
            subtitle="Try adjusting your search or filters to find what you are looking for."
            actionLabel="Clear Filters"
            onAction={() => show('Filters cleared!', 'success')}
          />
        </Section>

        <Section title="Modal">
          <Button onPress={() => setModalVisible(true)}>Open Modal</Button>
          <Modal visible={modalVisible} onClose={() => setModalVisible(false)} position="center">
            <Text style={[styles.modalTitle, { color: colors.text }]}>Hello!</Text>
            <Text style={{ color: colors.textSecondary, marginBottom: 16 }}>
              This is a centered modal with backdrop dismiss.
            </Text>
            <Button variant="primary" onPress={() => setModalVisible(false)}>Close</Button>
          </Modal>
        </Section>

        <Section title="ActionSheet">
          <Button variant="outline" onPress={() => setActionSheetVisible(true)}>Open Action Sheet</Button>
          <ActionSheet
            visible={actionSheetVisible}
            onClose={() => setActionSheetVisible(false)}
            options={[
              { label: 'Share', onPress: () => show('Shared!', 'success') },
              { label: 'Edit', onPress: () => show('Editing', 'info') },
              { label: 'Delete', onPress: () => show('Deleted', 'error'), destructive: true },
            ]}
          />
        </Section>

        <View style={{ height: 60 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const App: React.FC = () => (
  <ThemeProvider>
    <ToastProvider>
      <DemoContent />
    </ToastProvider>
  </ThemeProvider>
);

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  badgeBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
});

export default App;
