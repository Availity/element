import{j as t}from"./iframe-Akyif_kJ.js";import{I as m}from"./index-DZvU3Hu2.js";import{A as n}from"./index-CjVrd-1n.js";import{U as o,h as p}from"./index-mk8DV2VX.js";import{G as a}from"./index-C9AslKut.js";import{T as d}from"./index-CN_7b8j_.js";import{L as s}from"./ListItemAvatar-BNkDnOQh.js";import{L as c,a as l}from"./ListItemText-BmYAXvA-.js";import{L as u}from"./ListItem-y_U4sZCp.js";import{L}from"./ListItemButton-Da2PG5WN.js";import"./preload-helper-PPVm8Dsz.js";import"./IconButton-B31PN2aj.js";import"./memoTheme-qmxIQ4vo.js";import"./styled-BZWw2CFZ.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-Q09GQk8h.js";import"./useTimeout-BtGpDnrK.js";import"./TransitionGroupContext-WkQj1cvZ.js";import"./useForkRef-DTT5PF9b.js";import"./useEventCallback-DfQMfYJx.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BVi2wpTV.js";import"./Tooltip-L3NiaF3l.js";import"./useTheme-CU-m3mq5.js";import"./useSlot-Drtt_zIu.js";import"./mergeSlotProps-C33r8Mqn.js";import"./useControlled-Ckn8xOEF.js";import"./getReactElementRef-pzpRJrnL.js";import"./Portal-DjC2crGS.js";import"./utils-CEepg3ir.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-J2hObZn_.js";import"./Button-BDDhK6_u.js";import"./index-D_4g0L4G.js";import"./index-CLlj2l5N.js";import"./___vite-browser-external_commonjs-proxy-CetQTmsz.js";import"./index-CY8VLdQ2.js";import"./Avatar-Bkcqkld4.js";import"./createSvgIcon-ChsBgcwG.js";import"./SvgIcon-3tfi4tUo.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Box-D7_P3ttj.js";import"./Grid-DveAs5KW.js";import"./isMuiElement-DKkcxK9i.js";import"./styled-DvPHQ18W.js";import"./Stack-CrsDj4tD.js";import"./Container-CGGhhqdu.js";import"./Typography-FySsQQB0.js";import"./List-B55wK5h3.js";import"./ListItemText-D7CfNG4q.js";import"./listItemTextClasses-D_J2aVaO.js";import"./ListItem-DIni6BKL.js";import"./ListItemButton-CfXxUoRq.js";const It={title:"Components/List/ListItemAvatar",component:s,tags:["autodocs"],argTypes:{children:{control:!1}}},e={render:r=>t.jsx(s,{...r,children:t.jsx(n,{size:"m",children:t.jsx(o,{})})})},i={render:()=>t.jsxs(a,{container:!0,spacing:8,children:[t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-default-spacing-header",children:"Default Spacing"}),t.jsx(c,{"aria-labelledby":"users-default-spacing-header",children:[0,1,2,3].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]}),t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-dense-spacing-header",children:"Dense Spacing"}),t.jsx(c,{dense:!0,"aria-labelledby":"users-dense-spacing-header",children:[4,5,6,7].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: (args: ListItemAvatarProps) => <ListItemAvatar {...args}>
      <Avatar size="m">
        <UserIcon />
      </Avatar>
    </ListItemAvatar>
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Grid container spacing={8}>
      <Grid size={{
      xs: 12,
      sm: 6
    }}>
        <Typography variant="h6" component="div" id="users-default-spacing-header">
          Default Spacing
        </Typography>
        <List aria-labelledby="users-default-spacing-header">
          {[0, 1, 2, 3].map(value => <ListItem key={value} disablePadding secondaryAction={<IconButton title="message">
                  <MailIcon />
                </IconButton>}>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar size="m">
                    <UserIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="List item" secondary="Secondary" />
              </ListItemButton>
            </ListItem>)}
        </List>
      </Grid>
      <Grid size={{
      xs: 12,
      sm: 6
    }}>
        <Typography variant="h6" component="div" id="users-dense-spacing-header">
          Dense Spacing
        </Typography>
        <List dense aria-labelledby="users-dense-spacing-header">
          {[4, 5, 6, 7].map(value => <ListItem key={value} disablePadding secondaryAction={<IconButton title="message">
                  <MailIcon />
                </IconButton>}>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar size="m">
                    <UserIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="List item" secondary="Secondary" />
              </ListItemButton>
            </ListItem>)}
        </List>
      </Grid>
    </Grid>
}`,...i.parameters?.docs?.source}}};const gt=["_ListItemAvatar","_UserList"];export{e as _ListItemAvatar,i as _UserList,gt as __namedExportsOrder,It as default};
